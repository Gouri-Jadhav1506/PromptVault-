import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { INITIAL_PROMPTS, AI_MODELS, CATEGORIES } from './data/promptsData.ts';
import { ARTICLES } from './data/articlesData.ts';
import type { Prompt, Category, AIModel, PromptComment } from './types.ts';
import type { ArticlePost } from './data/articlesData.ts';

const DB_PATH = path.resolve(process.cwd(), 'promptseen.db');

class PromptseenDB {
  private db: DatabaseSync;

  constructor() {
    this.db = new DatabaseSync(DB_PATH);
    this.initTables();
    this.seedIfEmpty();
  }

  private initTables() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS categories (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT,
        icon TEXT,
        count INTEGER DEFAULT 0
      );

      CREATE TABLE IF NOT EXISTS ai_models (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        provider TEXT NOT NULL,
        badge_color TEXT NOT NULL,
        text_color TEXT NOT NULL,
        border_color TEXT NOT NULL,
        icon_name TEXT NOT NULL,
        description TEXT
      );

      CREATE TABLE IF NOT EXISTS prompts (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        slug TEXT UNIQUE NOT NULL,
        description TEXT NOT NULL,
        prompt_text TEXT NOT NULL,
        category TEXT NOT NULL,
        model TEXT NOT NULL,
        tags TEXT NOT NULL,
        author TEXT NOT NULL,
        variables TEXT,
        copies_count INTEGER DEFAULT 0,
        favorites_count INTEGER DEFAULT 0,
        rating REAL DEFAULT 5.0,
        reviews_count INTEGER DEFAULT 0,
        is_featured INTEGER DEFAULT 0,
        is_trending INTEGER DEFAULT 0,
        is_new INTEGER DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        status TEXT DEFAULT 'approved'
      );

      CREATE TABLE IF NOT EXISTS articles (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        excerpt TEXT NOT NULL,
        category TEXT NOT NULL,
        category_label TEXT NOT NULL,
        cover_image TEXT NOT NULL,
        date TEXT NOT NULL,
        read_time TEXT NOT NULL,
        content_markdown TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS collections (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        prompt_ids TEXT NOT NULL,
        created_at TEXT NOT NULL,
        is_public INTEGER DEFAULT 1,
        author TEXT
      );

      CREATE TABLE IF NOT EXISTS comments (
        id TEXT PRIMARY KEY,
        prompt_id TEXT NOT NULL,
        user_name TEXT NOT NULL,
        user_avatar TEXT,
        rating REAL DEFAULT 5.0,
        content TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS submissions (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        content TEXT NOT NULL,
        model TEXT NOT NULL,
        category TEXT NOT NULL,
        tags TEXT NOT NULL,
        author TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at TEXT NOT NULL
      );
    `);
  }

  private seedIfEmpty() {
    const countStmt = this.db.prepare('SELECT COUNT(*) as count FROM prompts');
    const result = countStmt.get() as { count: number };
    if (result && result.count > 0) return;

    // Seed Categories
    const insertCat = this.db.prepare(
      'INSERT OR IGNORE INTO categories (id, name, slug, description, icon, count) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const cat of CATEGORIES) {
      insertCat.run(cat.id, cat.name, cat.slug, cat.description || '', cat.icon || '', cat.count || 0);
    }

    // Seed AI Models
    const insertModel = this.db.prepare(
      'INSERT OR IGNORE INTO ai_models (id, name, provider, badge_color, text_color, border_color, icon_name, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const m of AI_MODELS) {
      insertModel.run(
        m.id,
        m.name,
        m.provider,
        m.badgeColor,
        m.textColor,
        m.borderColor,
        m.iconName,
        m.description || ''
      );
    }

    // Seed Prompts
    const insertPrompt = this.db.prepare(`
      INSERT OR IGNORE INTO prompts (
        id, title, slug, description, prompt_text, category, model, tags, author, variables,
        copies_count, favorites_count, rating, reviews_count, is_featured, is_trending, is_new, created_at, updated_at, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of INITIAL_PROMPTS) {
      insertPrompt.run(
        p.id,
        p.title,
        p.slug,
        p.description,
        p.promptText,
        p.category,
        p.model,
        JSON.stringify(p.tags || []),
        JSON.stringify(typeof p.author === 'string' ? { name: p.author } : p.author),
        JSON.stringify(p.variables || []),
        p.copiesCount || 0,
        p.favoritesCount || 0,
        p.rating || 5.0,
        p.reviewsCount || 0,
        p.isFeatured ? 1 : 0,
        p.isTrending ? 1 : 0,
        p.isNew ? 1 : 0,
        p.createdAt || new Date().toISOString(),
        p.updatedAt || new Date().toISOString(),
        p.status || 'approved'
      );
    }

    // Seed Articles
    const insertArt = this.db.prepare(`
      INSERT OR IGNORE INTO articles (id, slug, title, excerpt, category, category_label, cover_image, date, read_time, content_markdown)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const art of ARTICLES) {
      insertArt.run(
        art.id,
        art.slug,
        art.title,
        art.excerpt,
        art.category,
        art.categoryLabel,
        art.coverImage,
        art.date,
        art.readTime,
        art.contentMarkdown
      );
    }
  }

  private mapPromptRow(r: any): Prompt {
    let authorObj = { name: 'PromptSeen Staff', role: 'Creator' };
    try {
      if (r.author) authorObj = typeof r.author === 'string' && r.author.startsWith('{') ? JSON.parse(r.author) : { name: r.author };
    } catch {}

    return {
      id: r.id,
      title: r.title,
      slug: r.slug,
      description: r.description,
      promptText: r.prompt_text,
      category: r.category as any,
      model: r.model as any,
      tags: JSON.parse(r.tags || '[]'),
      author: authorObj,
      variables: JSON.parse(r.variables || '[]'),
      copiesCount: r.copies_count,
      favoritesCount: r.favorites_count,
      rating: r.rating,
      reviewsCount: r.reviews_count,
      isFeatured: Boolean(r.is_featured),
      isTrending: Boolean(r.is_trending),
      isNew: Boolean(r.is_new),
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      status: r.status as any
    };
  }

  // --- PUBLIC QUERY METHODS ---

  public getAllPrompts(): Prompt[] {
    const stmt = this.db.prepare('SELECT * FROM prompts ORDER BY created_at DESC');
    const rows = stmt.all() as any[];
    return rows.map(r => this.mapPromptRow(r));
  }

  public getPromptByIdOrSlug(idOrSlug: string): Prompt | null {
    const stmt = this.db.prepare('SELECT * FROM prompts WHERE id = ? OR slug = ?');
    const r = stmt.get(idOrSlug, idOrSlug) as any;
    if (!r) return null;
    return this.mapPromptRow(r);
  }

  public getPromptsByCategory(category: string): Prompt[] {
    const stmt = this.db.prepare('SELECT * FROM prompts WHERE category = ? ORDER BY created_at DESC');
    const rows = stmt.all(category) as any[];
    return rows.map(r => this.mapPromptRow(r));
  }

  public getPromptsByModel(modelId: string): Prompt[] {
    const stmt = this.db.prepare('SELECT * FROM prompts WHERE model = ? ORDER BY created_at DESC');
    const rows = stmt.all(modelId) as any[];
    return rows.map(r => this.mapPromptRow(r));
  }

  public getAllCategories(): Category[] {
    const stmt = this.db.prepare('SELECT * FROM categories');
    const rows = stmt.all() as any[];
    return rows.map(r => ({
      id: r.id as any,
      name: r.name,
      slug: r.slug,
      description: r.description,
      icon: r.icon,
      count: r.count
    }));
  }

  public getAllModels(): AIModel[] {
    const stmt = this.db.prepare('SELECT * FROM ai_models');
    const rows = stmt.all() as any[];
    return rows.map(r => ({
      id: r.id as any,
      name: r.name,
      provider: r.provider,
      badgeColor: r.badge_color,
      textColor: r.text_color,
      borderColor: r.border_color,
      iconName: r.icon_name,
      description: r.description
    }));
  }

  public getAllArticles(): ArticlePost[] {
    const stmt = this.db.prepare('SELECT * FROM articles ORDER BY id ASC');
    const rows = stmt.all() as any[];
    return rows.map(r => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      category: r.category,
      categoryLabel: r.category_label,
      coverImage: r.cover_image,
      date: r.date,
      readTime: r.read_time,
      prompts: [],
      contentMarkdown: r.content_markdown
    }));
  }

  public getArticleBySlug(slug: string): ArticlePost | null {
    const stmt = this.db.prepare('SELECT * FROM articles WHERE slug = ?');
    const r = stmt.get(slug) as any;
    if (!r) return null;
    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      category: r.category,
      categoryLabel: r.category_label,
      coverImage: r.cover_image,
      date: r.date,
      readTime: r.read_time,
      prompts: [],
      contentMarkdown: r.content_markdown
    };
  }

  public getComments(promptId: string): PromptComment[] {
    const stmt = this.db.prepare('SELECT * FROM comments WHERE prompt_id = ? ORDER BY created_at DESC');
    const rows = stmt.all(promptId) as any[];
    return rows.map(r => ({
      id: r.id,
      promptId: r.prompt_id,
      userName: r.user_name,
      userAvatar: r.user_avatar,
      rating: r.rating,
      content: r.content,
      createdAt: r.created_at
    }));
  }

  public addComment(promptId: string, userName: string, content: string, rating: number = 5): PromptComment {
    const id = 'cm-' + Date.now();
    const createdAt = new Date().toISOString();
    const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userName)}`;
    const stmt = this.db.prepare(
      'INSERT INTO comments (id, prompt_id, user_name, user_avatar, rating, content, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    stmt.run(id, promptId, userName, avatar, rating, content, createdAt);
    return { id, promptId, userName, userAvatar: avatar, rating, content, createdAt };
  }

  public addSubmission(data: {
    title: string;
    description: string;
    content: string;
    model: string;
    category: string;
    tags: string[];
    author: string;
  }) {
    const id = 'sub-' + Date.now();
    const createdAt = new Date().toISOString();
    const status = 'approved';
    const stmt = this.db.prepare(`
      INSERT INTO submissions (id, title, description, content, model, category, tags, author, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      id,
      data.title,
      data.description,
      data.content,
      data.model,
      data.category,
      JSON.stringify(data.tags),
      data.author,
      status,
      createdAt
    );

    // Create corresponding Prompt entry in the prompts table so it appears everywhere immediately
    const cleanSlug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'prompt';
    const slug = `${cleanSlug}-${Date.now().toString(36)}`;
    const promptId = 'prompt-user-' + Date.now();

    const authorObj = JSON.stringify({ name: data.author, role: 'Community Contributor', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' });

    const insertPrompt = this.db.prepare(`
      INSERT OR REPLACE INTO prompts (
        id, title, slug, description, prompt_text, category, model, tags, author, variables,
        copies_count, favorites_count, rating, reviews_count, is_featured, is_trending, is_new, created_at, updated_at, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertPrompt.run(
      promptId,
      data.title,
      slug,
      data.description || data.title,
      data.content,
      data.category,
      data.model,
      JSON.stringify(data.tags || []),
      authorObj,
      JSON.stringify([]),
      0,
      0,
      5.0,
      1,
      0,
      0,
      1,
      createdAt,
      createdAt,
      status
    );

    return { id, promptId, slug, ...data, status, createdAt };
  }

  public getSubmissions() {
    const stmt = this.db.prepare('SELECT * FROM submissions ORDER BY created_at DESC');
    const rows = stmt.all() as any[];
    return rows.map(r => ({
      ...r,
      tags: JSON.parse(r.tags || '[]')
    }));
  }

  public approveSubmission(id: string) {
    const updateStmt = this.db.prepare('UPDATE submissions SET status = ? WHERE id = ?');
    updateStmt.run('approved', id);

    const subStmt = this.db.prepare('SELECT * FROM submissions WHERE id = ?');
    const sub = subStmt.get(id) as any;
    if (sub) {
      const cleanSlug = sub.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'prompt';
      const slug = `${cleanSlug}-${Date.now().toString(36)}`;
      const promptId = 'prompt-approved-' + Date.now();
      const authorObj = JSON.stringify({ name: sub.author, role: 'Community Contributor', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' });

      let tags = [];
      try { tags = JSON.parse(sub.tags); } catch { tags = [sub.tags]; }

      const insertPrompt = this.db.prepare(`
        INSERT OR REPLACE INTO prompts (
          id, title, slug, description, prompt_text, category, model, tags, author, variables,
          copies_count, favorites_count, rating, reviews_count, is_featured, is_trending, is_new, created_at, updated_at, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      insertPrompt.run(
        promptId,
        sub.title,
        slug,
        sub.description,
        sub.content,
        sub.category,
        sub.model,
        JSON.stringify(tags),
        authorObj,
        JSON.stringify([]),
        0, 0, 5.0, 1, 0, 0, 1,
        sub.created_at || new Date().toISOString(),
        new Date().toISOString(),
        'approved'
      );
    }
  }

  public rejectSubmission(id: string) {
    const updateStmt = this.db.prepare('UPDATE submissions SET status = ? WHERE id = ?');
    updateStmt.run('rejected', id);
  }
}

export const db = new PromptseenDB();
