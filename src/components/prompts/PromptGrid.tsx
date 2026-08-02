import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, LayoutGrid, List, Sparkles, CheckCircle } from 'lucide-react';
import type { Prompt, FilterState } from '../../lib/types';
import { CATEGORIES, AI_MODELS } from '../../lib/data/promptsData';
import { PromptStore } from '../../lib/store';
import PromptCard from './PromptCard';

interface PromptGridProps {
  initialCategory?: string;
  initialModel?: string;
  initialQuery?: string;
}

export default function PromptGrid({ initialCategory = 'all', initialModel = 'all', initialQuery = '' }: PromptGridProps) {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: initialQuery,
    selectedCategory: initialCategory,
    selectedModel: initialModel,
    sortBy: 'trending',
    layoutMode: 'grid'
  });

  useEffect(() => {
    const loadPrompts = async () => {
      try {
        const res = await fetch('/api/prompts');
        const data = await res.json();
        const localApproved = PromptStore.getSubmissions().filter(s => s.status === 'approved');

        if (Array.isArray(data) && data.length > 0) {
          const dbIds = new Set(data.map((p: Prompt) => p.id || p.slug));
          const merged = [...data];
          for (const localP of localApproved) {
            if (!dbIds.has(localP.id) && !dbIds.has(localP.slug)) {
              merged.unshift(localP);
            }
          }
          setPrompts(merged);
        } else {
          setPrompts(PromptStore.getAllPrompts());
        }
      } catch {
        setPrompts(PromptStore.getAllPrompts());
      }
    };

    loadPrompts();

    const handleSubUpdated = () => {
      loadPrompts();
    };
    window.addEventListener('promptseen_submissions_updated', handleSubUpdated);
    return () => window.removeEventListener('promptseen_submissions_updated', handleSubUpdated);
  }, []);

  const handleToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredPrompts = useMemo(() => {
    return prompts.filter(prompt => {
      // Search query match
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = prompt.title.toLowerCase().includes(query);
        const matchesDesc = prompt.description.toLowerCase().includes(query);
        const matchesText = prompt.promptText.toLowerCase().includes(query);
        const matchesTags = prompt.tags.some(t => t.toLowerCase().includes(query));
        if (!matchesTitle && !matchesDesc && !matchesText && !matchesTags) return false;
      }

      // Category match
      if (filters.selectedCategory !== 'all' && prompt.category !== filters.selectedCategory) {
        return false;
      }

      // AI Model match
      if (filters.selectedModel !== 'all' && prompt.model !== filters.selectedModel) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (filters.sortBy === 'copies') {
        return b.copiesCount - a.copiesCount;
      }
      // default: trending
      return (b.copiesCount + b.favoritesCount * 2) - (a.copiesCount + a.favoritesCount * 2);
    });
  }, [prompts, filters]);

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl animate-in slide-in-from-bottom-5">
          <CheckCircle className="h-5 w-5 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Filter Control Header */}
      <div className="glass-panel p-4 space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Live Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Filter prompts by keyword, technique..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
              className="input-field pl-10 py-2 text-sm"
            />
          </div>

          {/* Controls Right */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[var(--text-muted)] font-medium hidden sm:inline">Sort:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                className="input-field !w-auto py-1.5 text-xs font-semibold"
              >
                <option value="trending">🔥 Trending</option>
                <option value="newest">✨ Newest First</option>
                <option value="rating">⭐ Highest Rated</option>
                <option value="copies">🚀 Most Copied</option>
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="flex items-center rounded-lg bg-[var(--bg-surface)] p-1 border border-[var(--border-main)]">
              <button
                onClick={() => setFilters({ ...filters, layoutMode: 'grid' })}
                className={`p-1.5 rounded-md transition-colors ${
                  filters.layoutMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setFilters({ ...filters, layoutMode: 'list' })}
                className={`p-1.5 rounded-md transition-colors ${
                  filters.layoutMode === 'list' ? 'bg-indigo-600 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                }`}
                title="List View"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category & Model Chips */}
        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
          {/* Categories Horizontal Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider pr-1">Category:</span>
            <button
              onClick={() => setFilters({ ...filters, selectedCategory: 'all' })}
              className={`badge transition-all cursor-pointer ${
                filters.selectedCategory === 'all' 
                  ? 'bg-indigo-600 text-white border-indigo-500' 
                  : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-main)] hover:border-indigo-500/50'
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilters({ ...filters, selectedCategory: cat.id })}
                className={`badge transition-all cursor-pointer whitespace-nowrap ${
                  filters.selectedCategory === cat.id 
                    ? 'bg-indigo-600 text-white border-indigo-500' 
                    : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-main)] hover:border-indigo-500/50'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* AI Models Horizontal Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider pr-1">AI Model:</span>
            <button
              onClick={() => setFilters({ ...filters, selectedModel: 'all' })}
              className={`badge transition-all cursor-pointer ${
                filters.selectedModel === 'all' 
                  ? 'bg-purple-600 text-white border-purple-500' 
                  : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-main)] hover:border-purple-500/50'
              }`}
            >
              All Models
            </button>
            {AI_MODELS.map(m => (
              <button
                key={m.id}
                onClick={() => setFilters({ ...filters, selectedModel: m.id })}
                className={`badge transition-all cursor-pointer whitespace-nowrap ${
                  filters.selectedModel === m.id 
                    ? 'bg-purple-600 text-white border-purple-500' 
                    : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-main)] hover:border-purple-500/50'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header Info */}
      <div className="flex items-center justify-between px-1 text-xs text-[var(--text-muted)]">
        <span>Showing <strong className="text-[var(--text-main)]">{filteredPrompts.length}</strong> AI Prompts</span>
        {(filters.selectedCategory !== 'all' || filters.selectedModel !== 'all' || filters.searchQuery) && (
          <button
            onClick={() => setFilters({ searchQuery: '', selectedCategory: 'all', selectedModel: 'all', sortBy: 'trending', layoutMode: 'grid' })}
            className="text-indigo-400 hover:underline cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Prompts Catalog Display */}
      {filteredPrompts.length > 0 ? (
        <div className={
          filters.layoutMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
            : 'flex flex-col gap-4'
        }>
          {filteredPrompts.map(prompt => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              onToast={handleToast}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel text-center py-16 px-4 space-y-3">
          <Sparkles className="h-10 w-10 text-indigo-400 mx-auto opacity-40" />
          <h3 className="font-heading text-lg font-bold text-[var(--text-main)]">No Prompts Found</h3>
          <p className="text-sm text-[var(--text-muted)] max-w-sm mx-auto">
            Try adjusting your search query or selecting a different category/AI model filter.
          </p>
          <button
            onClick={() => setFilters({ searchQuery: '', selectedCategory: 'all', selectedModel: 'all', sortBy: 'trending', layoutMode: 'grid' })}
            className="btn btn-secondary btn-sm mt-2"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
