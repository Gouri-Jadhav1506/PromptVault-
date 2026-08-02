import React, { useState } from 'react';
import { X, Copy, Check, Sliders, Sparkles } from 'lucide-react';
import type { Prompt } from '../../lib/types';

interface VariableEditorProps {
  prompt: Prompt;
  isOpen: boolean;
  onClose: () => void;
  onCopy: (finalText: string) => void;
}

export default function VariableEditor({ prompt, isOpen, onClose, onCopy }: VariableEditorProps) {
  if (!isOpen) return null;

  const initialValues: Record<string, string> = {};
  prompt.variables?.forEach(v => {
    initialValues[v.name] = v.defaultValue || '';
  });

  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [copied, setCopied] = useState<boolean>(false);

  // Replace placeholders in text
  const computeFinalText = () => {
    let text = prompt.promptText;
    Object.entries(values).forEach(([key, val]) => {
      text = text.replaceAll(`[${key}]`, val || `[${key}]`);
    });
    return text;
  };

  const handleCopy = () => {
    const finalText = computeFinalText();
    navigator.clipboard.writeText(finalText);
    setCopied(true);
    onCopy(finalText);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="glass-panel w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-main)] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-main)] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
              <Sliders className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-[var(--text-main)]">Customize Prompt Variables</h3>
              <p className="text-xs text-[var(--text-muted)]">Fill in variables to generate your customized prompt</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[70vh] overflow-y-auto p-6 space-y-6">
          {/* Inputs Section */}
          {prompt.variables && prompt.variables.length > 0 ? (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-400">Template Fields</h4>
              <div className="grid grid-cols-1 gap-4">
                {prompt.variables.map((v) => (
                  <div key={v.name} className="space-y-1.5">
                    <label className="text-xs font-semibold text-[var(--text-main)] flex items-center justify-between">
                      <span>{v.label}</span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">[{v.name}]</span>
                    </label>
                    <input
                      type="text"
                      value={values[v.name] || ''}
                      onChange={(e) => setValues({ ...values, [v.name]: e.target.value })}
                      placeholder={v.placeholder || `Enter ${v.label.toLowerCase()}...`}
                      className="input-field py-2 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">This prompt has no dynamic placeholders. Preview final output below.</p>
          )}

          {/* Live Preview Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">Live Prompt Preview</span>
              <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                <Sparkles className="h-3 w-3" /> Auto-Formatted
              </span>
            </div>
            <pre className="code-block font-mono text-xs max-h-48 overflow-y-auto">
              {computeFinalText()}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-main)] px-6 py-4 bg-[var(--bg-surface)]/50">
          <button onClick={onClose} className="btn btn-secondary btn-sm">
            Cancel
          </button>
          <button onClick={handleCopy} className="btn btn-primary btn-sm">
            {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied Customized Prompt!' : 'Copy Customized Prompt'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
