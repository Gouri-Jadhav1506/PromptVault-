import React, { useState, useEffect } from 'react';
import { Bookmark, FolderPlus, Sparkles, TrendingUp, Copy, Clock, Trash2, ShieldCheck, CheckCircle } from 'lucide-react';
import type { Collection, Prompt } from '../../lib/types';
import { PromptStore } from '../../lib/store';
import PromptCard from '../prompts/PromptCard';

export default function DashboardOverview() {
  const [activeTab, setActiveTab] = useState<'saved' | 'collections' | 'analytics'>('saved');
  const [savedPrompts, setSavedPrompts] = useState<Prompt[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [newColTitle, setNewColTitle] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    loadData();
    const handleFavs = () => loadData();
    window.addEventListener('promptseen_favorites_updated', handleFavs);
    return () => window.removeEventListener('promptseen_favorites_updated', handleFavs);
  }, []);

  const loadData = () => {
    const favIds = PromptStore.getFavorites();
    const all = PromptStore.getAllPrompts();
    setSavedPrompts(all.filter(p => favIds.includes(p.id)));
    setCollections(PromptStore.getCollections());
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColTitle.trim()) return;
    PromptStore.createCollection(newColTitle.trim(), newColDesc.trim());
    setNewColTitle('');
    setNewColDesc('');
    setCollections(PromptStore.getCollections());
    setToast('Collection created successfully!');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl">
          <CheckCircle className="h-5 w-5 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Stats Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="glass-panel p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
            <span>Saved Favorites</span>
            <Bookmark className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="font-heading text-2xl font-bold gradient-text">{savedPrompts.length}</p>
        </div>

        <div className="glass-panel p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
            <span>My Collections</span>
            <FolderPlus className="h-4 w-4 text-purple-400" />
          </div>
          <p className="font-heading text-2xl font-bold gradient-text">{collections.length}</p>
        </div>

        <div className="glass-panel p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-semibold">
            <span>Copies & Usage</span>
            <Copy className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="font-heading text-2xl font-bold gradient-text">142</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-4 border-b border-[var(--border-main)] pb-3">
        <button
          onClick={() => setActiveTab('saved')}
          className={`font-heading text-sm font-bold pb-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'saved' ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>Saved Prompts ({savedPrompts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('collections')}
          className={`font-heading text-sm font-bold pb-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'collections' ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <FolderPlus className="h-4 w-4" />
          <span>My Collections ({collections.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`font-heading text-sm font-bold pb-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'analytics' ? 'border-b-2 border-indigo-500 text-indigo-400' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Usage Analytics</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          {savedPrompts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedPrompts.map(prompt => (
                <PromptCard key={prompt.id} prompt={prompt} />
              ))}
            </div>
          ) : (
            <div className="glass-panel text-center py-12 px-4 space-y-3">
              <Bookmark className="h-10 w-10 text-indigo-400 mx-auto opacity-40" />
              <h3 className="font-heading text-base font-bold text-[var(--text-main)]">No Saved Prompts Yet</h3>
              <p className="text-xs text-[var(--text-muted)]">Click the bookmark icon on any prompt to save it to your dashboard.</p>
              <a href="/explore" className="btn btn-primary btn-sm mt-2 inline-flex">Explore Library</a>
            </div>
          )}
        </div>
      )}

      {activeTab === 'collections' && (
        <div className="space-y-6">
          {/* Create Collection Form */}
          <form onSubmit={handleCreateCollection} className="glass-panel p-5 space-y-3">
            <h4 className="font-heading text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <FolderPlus className="h-4 w-4 text-purple-400" />
              <span>Create New Collection</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Collection Title (e.g. My ChatGPT Coding Tools)"
                value={newColTitle}
                onChange={(e) => setNewColTitle(e.target.value)}
                className="input-field py-2 text-xs"
                required
              />
              <input
                type="text"
                placeholder="Description..."
                value={newColDesc}
                onChange={(e) => setNewColDesc(e.target.value)}
                className="input-field py-2 text-xs"
              />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn btn-primary btn-sm">Create Collection</button>
            </div>
          </form>

          {/* Collections List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collections.map(col => (
              <div key={col.id} className="glass-panel p-5 space-y-2 border-l-4 border-l-purple-500">
                <h4 className="font-heading text-base font-bold text-[var(--text-main)]">{col.title}</h4>
                <p className="text-xs text-[var(--text-muted)]">{col.description}</p>
                <div className="flex items-center justify-between pt-2 text-xs text-[var(--text-dim)] font-mono">
                  <span>{col.promptIds.length} Prompts saved</span>
                  <span>{new Date(col.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="glass-panel p-6 space-y-4">
          <h4 className="font-heading text-base font-bold text-[var(--text-main)]">Activity Breakdown</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs border-b border-[var(--border-subtle)] pb-2">
              <span className="text-[var(--text-muted)]">Top Used AI Model</span>
              <span className="font-bold text-emerald-400">ChatGPT (GPT-4o) - 58%</span>
            </div>
            <div className="flex items-center justify-between text-xs border-b border-[var(--border-subtle)] pb-2">
              <span className="text-[var(--text-muted)]">Favorite Category</span>
              <span className="font-bold text-indigo-400">Software & Code (42%)</span>
            </div>
            <div className="flex items-center justify-between text-xs border-b border-[var(--border-subtle)] pb-2">
              <span className="text-[var(--text-muted)]">Total Prompts Executed</span>
              <span className="font-bold text-purple-400">142 Copies</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
