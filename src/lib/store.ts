import { INITIAL_PROMPTS } from './data/promptsData';
import type { Prompt, Collection, PromptComment, UserProfile } from './types';

const FAVORITES_KEY = 'promptseen_favorites';
const COLLECTIONS_KEY = 'promptseen_collections';
const SUBMISSIONS_KEY = 'promptseen_submissions';
const USER_KEY = 'promptseen_user';
const RATINGS_KEY = 'promptseen_ratings';

export class PromptStore {
  // Favorites Management
  static getFavorites(): string[] {
    if (typeof window === 'undefined') return ['prompt-1', 'prompt-2'];
    try {
      const data = localStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : ['prompt-1', 'prompt-2'];
    } catch {
      return ['prompt-1', 'prompt-2'];
    }
  }

  static toggleFavorite(promptId: string): boolean {
    if (typeof window === 'undefined') return false;
    const favs = this.getFavorites();
    const exists = favs.includes(promptId);
    const updated = exists 
      ? favs.filter(id => id !== promptId)
      : [...favs, promptId];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('promptseen_favorites_updated', { detail: updated }));
    return !exists;
  }

  static isFavorite(promptId: string): boolean {
    return this.getFavorites().includes(promptId);
  }

  // Collections Management
  static getCollections(): Collection[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(COLLECTIONS_KEY);
      if (data) return JSON.parse(data);
      
      const defaultCollections: Collection[] = [
        {
          id: 'col-1',
          title: 'Daily AI Productivity Kit',
          description: 'Essential ChatGPT & Claude prompts for workflow automation',
          promptIds: ['prompt-1', 'prompt-3', 'prompt-7'],
          createdAt: new Date().toISOString(),
          isPublic: true
        },
        {
          id: 'col-2',
          title: 'Midjourney & Flux Art Direction',
          description: 'Photorealistic textures, lighting, and camera optics presets',
          promptIds: ['prompt-2', 'prompt-5'],
          createdAt: new Date().toISOString(),
          isPublic: true
        }
      ];
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(defaultCollections));
      return defaultCollections;
    } catch {
      return [];
    }
  }

  static createCollection(title: string, description: string): Collection {
    const collections = this.getCollections();
    const newCol: Collection = {
      id: 'col-' + Date.now(),
      title,
      description,
      promptIds: [],
      createdAt: new Date().toISOString(),
      isPublic: true
    };
    const updated = [newCol, ...collections];
    if (typeof window !== 'undefined') {
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('promptseen_collections_updated', { detail: updated }));
    }
    return newCol;
  }

  static addPromptToCollection(collectionId: string, promptId: string): void {
    const collections = this.getCollections();
    const updated = collections.map(col => {
      if (col.id === collectionId && !col.promptIds.includes(promptId)) {
        return { ...col, promptIds: [...col.promptIds, promptId] };
      }
      return col;
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('promptseen_collections_updated', { detail: updated }));
    }
  }

  // Community Submissions for Admin Workflow
  static getSubmissions(): Prompt[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(SUBMISSIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static submitPrompt(newPromptData: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'copiesCount' | 'favoritesCount' | 'rating' | 'reviewsCount' | 'status'>): Prompt {
    const newPrompt: Prompt = {
      ...newPromptData,
      id: 'prompt-user-' + Date.now(),
      copiesCount: 0,
      favoritesCount: 0,
      rating: 5.0,
      reviewsCount: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'approved'
    };
    const existing = this.getSubmissions();
    const updated = [newPrompt, ...existing];
    if (typeof window !== 'undefined') {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('promptseen_submissions_updated', { detail: updated }));
    }
    return newPrompt;
  }

  static updateSubmissionStatus(id: string, status: 'approved' | 'rejected'): void {
    const submissions = this.getSubmissions();
    const updated = submissions.map(item => item.id === id ? { ...item, status } : item);
    if (typeof window !== 'undefined') {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('promptseen_submissions_updated', { detail: updated }));
    }
  }

  // User Profile Session
  static getCurrentUser(): UserProfile | null {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(USER_KEY);
      if (data) return JSON.parse(data);
      const defaultUser: UserProfile = {
        id: 'usr-1',
        name: 'Demo Creator',
        email: 'creator@promptseen.io',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        role: 'admin',
        createdAt: '2026-01-15T00:00:00Z'
      };
      localStorage.setItem(USER_KEY, JSON.stringify(defaultUser));
      return defaultUser;
    } catch {
      return null;
    }
  }

  // Combine initial prompts with user-approved submissions
  static getAllPrompts(): Prompt[] {
    const submissions = this.getSubmissions().filter(s => s.status === 'approved');
    return [...INITIAL_PROMPTS, ...submissions];
  }
}
