import React, { useState, useEffect } from 'react';
import { Copy, Check, Bookmark, Star, Sliders, ArrowUpRight, Sparkles, MessageSquare } from 'lucide-react';
import type { Prompt } from '../../lib/types';
import { AI_MODELS } from '../../lib/data/promptsData';
import { PromptStore } from '../../lib/store';
import VariableEditor from './VariableEditor';

interface PromptCardProps {
  prompt: Prompt;
  onToast?: (msg: string) => void;
}

export default function PromptCard({ prompt, onToast }: PromptCardProps) {
  const [isFav, setIsFav] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [copyCount, setCopyCount] = useState<number>(prompt.copiesCount);

  const modelMeta = AI_MODELS.find(m => m.id === prompt.model) || AI_MODELS[0];

  useEffect(() => {
    setIsFav(PromptStore.isFavorite(prompt.id));
  }, [prompt.id]);

  const handleToggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const newState = PromptStore.toggleFavorite(prompt.id);
    setIsFav(newState);
    if (onToast) {
      onToast(newState ? 'Saved prompt to your favorites!' : 'Removed prompt from favorites');
    }
  };

  const handleQuickCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    navigator.clipboard.writeText(prompt.promptText);
    setCopied(true);
    setCopyCount(prev => prev + 1);
    if (onToast) onToast('Copied prompt text to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEditorCopy = (finalText: string) => {
    setCopyCount(prev => prev + 1);
    if (onToast) onToast('Copied customized prompt to clipboard!');
  };

  return (
    <>
      <div className="glass-panel group relative flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-accent)] hover:shadow-2xl">
        <div className="space-y-3.5">
          {/* Card Header: AI Model & Category Badges */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="badge"
              style={{
                backgroundColor: modelMeta.badgeColor,
                color: modelMeta.textColor,
                borderColor: modelMeta.borderColor,
                borderWidth: '1px'
              }}
            >
              <Sparkles className="h-3 w-3" />
              {modelMeta.name}
            </span>

            <div className="flex items-center gap-1.5">
              {prompt.isTrending && (
                <span className="badge bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Trending
                </span>
              )}
              {prompt.isFeatured && (
                <span className="badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  Featured
                </span>
              )}
              {/* Bookmark Toggle */}
              <button
                onClick={handleToggleFav}
                className={`rounded-lg p-1.5 transition-colors ${
                  isFav ? 'bg-indigo-500/20 text-indigo-400' : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]'
                }`}
                title={isFav ? 'Remove Favorite' : 'Save Favorite'}
              >
                <Bookmark className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Title & Description */}
          <div className="space-y-1.5">
            <a href={`/prompt/${prompt.slug || prompt.id}`} className="group/title block text-decoration-none">
              <h3 className="font-heading text-base font-bold text-[var(--text-main)] line-clamp-1 group-hover/title:text-indigo-400 transition-colors flex items-center justify-between">
                <span>{prompt.title}</span>
                <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-1 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all text-indigo-400" />
              </h3>
            </a>
            <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
              {prompt.description}
            </p>
          </div>

          {/* Prompt Snippet Preview */}
          <div className="relative overflow-hidden rounded-xl bg-[var(--bg-main)]/90 border border-[var(--border-subtle)] p-3">
            <p className="font-mono text-xs text-[var(--text-main)] line-clamp-3 leading-relaxed">
              {prompt.promptText}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {prompt.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] font-medium text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-0.5 rounded-md border border-[var(--border-subtle)]">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-muted)]">
          {/* Author & Stats */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 font-semibold text-amber-400">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>{prompt.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Copy className="h-3.5 w-3.5 text-[var(--text-dim)]" />
              <span>{copyCount.toLocaleString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5">
            {prompt.variables && prompt.variables.length > 0 && (
              <button
                onClick={() => setIsEditorOpen(true)}
                className="btn btn-secondary btn-sm !px-2.5 !py-1 text-[11px]"
                title="Customize Variables"
              >
                <Sliders className="h-3.5 w-3.5 text-indigo-400" />
                <span className="hidden sm:inline">Fill In</span>
              </button>
            )}

            <button
              onClick={handleQuickCopy}
              className={`btn btn-sm !px-3 !py-1 text-[11px] ${copied ? 'btn-secondary text-emerald-400 border-emerald-500/30' : 'btn-primary'}`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Variable Editor Modal */}
      <VariableEditor
        prompt={prompt}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onCopy={handleEditorCopy}
      />
    </>
  );
}
