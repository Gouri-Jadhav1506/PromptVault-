import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  Bookmark, 
  PlusCircle, 
  Menu, 
  X,
  Flame,
  Vault
} from 'lucide-react';
import { PromptStore } from '../../lib/store';

export default function Navbar() {
  const [favCount, setFavCount] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Favorites sync
    setFavCount(PromptStore.getFavorites().length);
    setUser(PromptStore.getCurrentUser());

    const handleFavsUpdate = (e: any) => {
      setFavCount(e.detail.length);
    };

    window.addEventListener('promptseen_favorites_updated', handleFavsUpdate);
    return () => window.removeEventListener('promptseen_favorites_updated', handleFavsUpdate);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/explore?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-main)] bg-[var(--bg-main)]/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        {/* Brand Logo - PromptVault */}
        <a href="/" className="flex items-center gap-2.5 text-decoration-none group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 p-0.5 shadow-md shadow-emerald-500/20 transition-transform group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white">
              <Vault className="h-4 w-4 text-emerald-600" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-xl font-extrabold tracking-tight text-[var(--text-main)]">
              Prompt<span className="text-emerald-500">Vault</span>
            </span>
          </div>
        </a>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search viral photo prompts for Gemini & ChatGPT..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10 pr-4 py-2 text-sm bg-[var(--bg-surface)] border-[var(--border-main)] rounded-full focus:border-emerald-500"
          />
        </form>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--text-muted)]">
          <a href="/" className="hover:text-[var(--text-main)] transition-colors">Home</a>
          <a href="/category/viral-images" className="hover:text-[var(--text-main)] transition-colors flex items-center gap-1">
            <Flame className="h-3.5 w-3.5 text-emerald-500" />
            <span>Viral Prompts</span>
          </a>
          <a href="/category/unique-prompts" className="hover:text-[var(--text-main)] transition-colors">Unique Prompts</a>
          <a href="/category/ai-reviews" className="hover:text-[var(--text-main)] transition-colors">AI Reviews</a>
          <a href="/blog" className="hover:text-[var(--text-main)] transition-colors">Blog</a>
          <a href="/explore" className="hover:text-[var(--text-main)] transition-colors">Explore All</a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Favorites Badge */}
          <a 
            href="/favorites" 
            className="relative p-2 text-[var(--text-muted)] hover:text-emerald-500 transition-colors rounded-lg hover:bg-[var(--bg-subtle)]"
            title="Saved Favorites"
          >
            <Bookmark className="h-5 w-5" />
            {favCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">
                {favCount}
              </span>
            )}
          </a>

          {/* Submit Prompt CTA */}
          <a href="/submit" className="hidden sm:inline-flex btn btn-primary btn-sm">
            <PlusCircle className="h-4 w-4" />
            <span>Submit Prompt</span>
          </a>

          {/* Account / Dashboard Link */}
          {user ? (
            <a href="/dashboard" className="flex items-center gap-2 p-1.5 rounded-full border border-[var(--border-main)] hover:border-emerald-500 transition-colors">
              <img src={user.avatar} alt={user.name} className="h-7 w-7 rounded-full object-cover" />
            </a>
          ) : (
            <a href="/login" className="btn btn-secondary btn-sm">
              <span>Sign In</span>
            </a>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[var(--border-main)] bg-[var(--bg-main)] px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search prompts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-9 py-2 text-sm"
            />
          </form>
          <div className="flex flex-col space-y-2 text-sm font-medium text-[var(--text-muted)]">
            <a href="/" className="py-2 hover:text-[var(--text-main)]">Home</a>
            <a href="/category/viral-images" className="py-2 hover:text-[var(--text-main)]">Viral Prompts</a>
            <a href="/category/unique-prompts" className="py-2 hover:text-[var(--text-main)]">Unique Prompts</a>
            <a href="/category/ai-reviews" className="py-2 hover:text-[var(--text-main)]">AI Reviews</a>
            <a href="/blog" className="py-2 hover:text-[var(--text-main)]">Blog Articles</a>
            <a href="/explore" className="py-2 hover:text-[var(--text-main)]">Explore Catalog</a>
            <a href="/submit" className="btn btn-primary justify-center mt-2">
              <PlusCircle className="h-4 w-4" />
              <span>Submit Prompt</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
