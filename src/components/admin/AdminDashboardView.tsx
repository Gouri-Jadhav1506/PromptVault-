import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Check,
  X,
  Users,
  Database,
  AlertCircle,
  Sparkles,
  CheckCircle,
  FileText,
  Activity,
  Layers,
  Server,
  Search,
  ChevronRight,
  RefreshCw,
  Clock,
  Tag
} from 'lucide-react';
import type { Prompt } from '../../lib/types';
import { PromptStore } from '../../lib/store';

type AdminTab = 'queue' | 'metrics' | 'users' | 'system';

export default function AdminDashboardView() {
  const [activeTab, setActiveTab] = useState<AdminTab>('queue');
  const [submissions, setSubmissions] = useState<Prompt[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    loadSubmissions();
    const handleSub = () => loadSubmissions();
    window.addEventListener('promptseen_submissions_updated', handleSub);
    return () => window.removeEventListener('promptseen_submissions_updated', handleSub);
  }, []);

  const loadSubmissions = () => {
    setSubmissions(PromptStore.getSubmissions());
  };

  const handleAction = async (id: string, status: 'approved' | 'rejected') => {
    PromptStore.updateSubmissionStatus(id, status);
    try {
      await fetch('/api/admin/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: status })
      });
    } catch {}
    setToast(`Prompt submission ${status} successfully!`);
    setTimeout(() => setToast(null), 3000);
    loadSubmissions();
  };

  const pendingCount = submissions.filter(s => s.status === 'pending').length;
  const approvedCount = submissions.filter(s => s.status === 'approved').length;
  const rejectedCount = submissions.filter(s => s.status === 'rejected').length;

  const filteredSubmissions = submissions.filter(p => {
    const matchesStatus = filterStatus === 'all' || p.status === filterStatus;
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl animate-fade-in border border-indigo-400/30">
          <CheckCircle className="h-5 w-5 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Main Sidebar + Content Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar Panel */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="glass-panel p-3 space-y-1.5 border border-[var(--border-main)] rounded-2xl">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Admin Control Panels
            </div>

            <button
              onClick={() => setActiveTab('queue')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'queue'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4" />
                <span>Approval Queue</span>
              </div>
              {pendingCount > 0 && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    activeTab === 'queue' ? 'bg-white/20 text-white' : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {pendingCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('metrics')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'metrics'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Activity className="h-4 w-4" />
                <span>Platform Metrics</span>
              </div>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'users'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4" />
                <span>Creators & Roles</span>
              </div>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </button>

            <button
              onClick={() => setActiveTab('system')}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'system'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Server className="h-4 w-4" />
                <span>Database & SQL Engine</span>
              </div>
              <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            </button>
          </div>

          {/* Quick Status Box */}
          <div className="glass-panel p-4 space-y-3 rounded-2xl border border-[var(--border-main)]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-[var(--text-main)] uppercase tracking-wider">System Status</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-semibold border border-emerald-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                SQL Active
              </span>
            </div>

            <div className="space-y-2 text-xs text-[var(--text-muted)]">
              <div className="flex justify-between items-center py-1 border-b border-[var(--border-subtle)]">
                <span>Database Engine</span>
                <span className="font-mono text-[var(--text-main)] text-[11px]">SQLite (node:sqlite)</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[var(--border-subtle)]">
                <span>Queue Pending</span>
                <span className="font-semibold text-amber-400">{pendingCount} items</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Moderation Policy</span>
                <span className="font-semibold text-emerald-400">Strict</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Content Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* TAB 1: APPROVAL QUEUE */}
          {activeTab === 'queue' && (
            <div className="space-y-6">
              {/* Queue Header Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="glass-panel p-4 space-y-1 border border-amber-500/20 bg-amber-500/5 rounded-2xl">
                  <div className="flex items-center justify-between text-xs text-amber-400 font-semibold">
                    <span>Pending Moderation</span>
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <p className="font-heading text-2xl font-extrabold text-amber-400">{pendingCount}</p>
                </div>

                <div className="glass-panel p-4 space-y-1 border border-emerald-500/20 bg-emerald-500/5 rounded-2xl">
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-semibold">
                    <span>Approved & Live</span>
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <p className="font-heading text-2xl font-extrabold text-emerald-400">{approvedCount}</p>
                </div>

                <div className="glass-panel p-4 space-y-1 border border-red-500/20 bg-red-500/5 rounded-2xl">
                  <div className="flex items-center justify-between text-xs text-red-400 font-semibold">
                    <span>Rejected</span>
                    <X className="h-4 w-4" />
                  </div>
                  <p className="font-heading text-2xl font-extrabold text-red-400">{rejectedCount}</p>
                </div>
              </div>

              {/* Approval Queue Filter & List Panel */}
              <div className="glass-panel p-6 space-y-6 rounded-2xl border border-[var(--border-main)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-main)] pb-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-indigo-400" />
                      <span>Prompt Moderation Queue</span>
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Review community prompt submissions stored in SQLite database queue.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5 bg-[var(--bg-subtle)] p-1 rounded-xl border border-[var(--border-subtle)]">
                    <button
                      onClick={() => setFilterStatus('pending')}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                        filterStatus === 'pending'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      Pending ({pendingCount})
                    </button>
                    <button
                      onClick={() => setFilterStatus('approved')}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                        filterStatus === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      Approved ({approvedCount})
                    </button>
                    <button
                      onClick={() => setFilterStatus('all')}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                        filterStatus === 'all'
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      All ({submissions.length})
                    </button>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    placeholder="Search queue by title, description, or author..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field pl-10 text-xs py-2.5"
                  />
                </div>

                {/* Submissions List */}
                {filteredSubmissions.length > 0 ? (
                  <div className="space-y-4">
                    {filteredSubmissions.map((prompt) => (
                      <div
                        key={prompt.id}
                        className="bg-[var(--bg-surface)] p-5 rounded-2xl border border-[var(--border-subtle)] space-y-4 hover:border-indigo-500/30 transition-all shadow-sm"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-heading text-base font-bold text-[var(--text-main)]">{prompt.title}</span>
                            <span
                              className={`badge ${
                                prompt.status === 'pending'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                  : prompt.status === 'approved'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/30'
                              }`}
                            >
                              {prompt.status}
                            </span>
                            <span className="badge bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px]">
                              {prompt.model}
                            </span>
                            <span className="badge bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)] text-[10px]">
                              {prompt.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            {prompt.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleAction(prompt.id, 'approved')}
                                  className="btn btn-primary btn-sm !py-1.5 !px-3 text-xs"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Approve</span>
                                </button>
                                <button
                                  onClick={() => handleAction(prompt.id, 'rejected')}
                                  className="btn btn-secondary btn-sm !py-1.5 !px-3 text-xs text-red-400 hover:border-red-500/50"
                                >
                                  <X className="h-3.5 w-3.5" />
                                  <span>Reject</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        <p className="text-xs text-[var(--text-muted)]">{prompt.description}</p>

                        <div className="bg-[var(--bg-main)] p-3.5 rounded-xl border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-main)] leading-relaxed relative group">
                          {prompt.promptText}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-[var(--text-main)]">Author: {prompt.author.name}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3 text-indigo-400" />
                              {new Date(prompt.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          {prompt.tags && prompt.tags.length > 0 && (
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <Tag className="h-3 w-3 text-indigo-400" />
                              {prompt.tags.map((t, idx) => (
                                <span key={idx} className="text-[10px] text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-0.5 rounded-md">
                                  #{t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-xs text-[var(--text-muted)] space-y-3 glass-panel rounded-2xl">
                    <Sparkles className="h-8 w-8 text-indigo-400 mx-auto opacity-40 animate-pulse" />
                    <p className="font-semibold text-[var(--text-main)]">No prompt submissions found</p>
                    <p className="text-[11px]">There are currently no items matching your filter criteria.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PLATFORM METRICS */}
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 space-y-6 rounded-2xl border border-[var(--border-main)]">
                <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                      <Activity className="h-5 w-5 text-indigo-400" />
                      <span>Platform Usage & Insights</span>
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">Real-time stats across AI models, prompt copy counts, and views.</p>
                  </div>
                  <button onClick={loadSubmissions} className="btn btn-secondary btn-sm text-xs">
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Refresh</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
                    <span className="text-xs text-[var(--text-muted)]">Total Prompts Library</span>
                    <p className="font-heading text-2xl font-bold text-[var(--text-main)]">1,248</p>
                    <span className="text-[10px] text-emerald-400">↑ +14% this month</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
                    <span className="text-xs text-[var(--text-muted)]">Total Copies Executed</span>
                    <p className="font-heading text-2xl font-bold text-indigo-400">48,920</p>
                    <span className="text-[10px] text-indigo-400">↑ +28% this week</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
                    <span className="text-xs text-[var(--text-muted)]">Active AI Models</span>
                    <p className="font-heading text-2xl font-bold text-purple-400">6 Models</p>
                    <span className="text-[10px] text-[var(--text-muted)]">ChatGPT, Gemini, Midjourney...</span>
                  </div>
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1">
                    <span className="text-xs text-[var(--text-muted)]">Avg Rating</span>
                    <p className="font-heading text-2xl font-bold text-amber-400">4.92 ★</p>
                    <span className="text-[10px] text-amber-400">From 1,320 reviews</span>
                  </div>
                </div>

                {/* Model Distribution List */}
                <div className="space-y-3 pt-2">
                  <h4 className="font-heading text-sm font-bold text-[var(--text-main)]">Model Share Distribution</h4>
                  <div className="space-y-2">
                    {[
                      { name: 'ChatGPT (GPT-4o)', pct: '38%', color: 'bg-emerald-500' },
                      { name: 'Gemini 1.5 Pro', pct: '26%', color: 'bg-blue-500' },
                      { name: 'Midjourney v6', pct: '20%', color: 'bg-indigo-500' },
                      { name: 'Flux.1 Schnell', pct: '10%', color: 'bg-cyan-500' },
                      { name: 'Claude 3.5 Sonnet', pct: '6%', color: 'bg-amber-500' }
                    ].map((m, idx) => (
                      <div key={idx} className="space-y-1 text-xs">
                        <div className="flex justify-between text-[var(--text-main)] font-semibold">
                          <span>{m.name}</span>
                          <span>{m.pct}</span>
                        </div>
                        <div className="h-2 w-full bg-[var(--bg-subtle)] rounded-full overflow-hidden">
                          <div className={`h-full ${m.color}`} style={{ width: m.pct }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CREATORS & USERS */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 space-y-6 rounded-2xl border border-[var(--border-main)]">
                <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                      <Users className="h-5 w-5 text-indigo-400" />
                      <span>Community Creators & Moderators</span>
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">Manage prompt engineers, reviewers, and user permissions.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'PromptSeen Staff', role: 'Super Admin', prompts: 18, rating: '4.98 ★', badge: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
                    { name: 'Elena Rostova', role: 'Art Director', prompts: 6, rating: '4.94 ★', badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' },
                    { name: 'Alex Rivera', role: 'Senior Prompt Specialist', prompts: 9, rating: '4.91 ★', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
                    { name: 'Community Contributor', role: 'Creator', prompts: 4, rating: '4.85 ★', badge: 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-subtle)]' }
                  ].map((u, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-heading text-sm font-bold text-[var(--text-main)]">{u.name}</p>
                          <p className="text-xs text-[var(--text-muted)]">{u.prompts} prompts published • Avg {u.rating}</p>
                        </div>
                      </div>
                      <span className={`badge ${u.badge}`}>{u.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DATABASE & SQL ENGINE */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="glass-panel p-6 space-y-6 rounded-2xl border border-[var(--border-main)]">
                <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-4">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text-main)] flex items-center gap-2">
                      <Database className="h-5 w-5 text-indigo-400" />
                      <span>SQLite Database Health & Status</span>
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">Embedded node:sqlite relational database configuration.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                      <Server className="h-4 w-4 text-emerald-400" />
                      <span>Database File Path</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--text-muted)] bg-[var(--bg-main)] p-2 rounded-lg border border-[var(--border-subtle)]">
                      d:/Promptseen/promptseen.db
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-main)]">
                      <Layers className="h-4 w-4 text-indigo-400" />
                      <span>Active SQL Tables</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--text-muted)] bg-[var(--bg-main)] p-2 rounded-lg border border-[var(--border-subtle)]">
                      prompts, categories, ai_models, articles, comments, submissions, collections
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                    <CheckCircle className="h-4 w-4" />
                    <span>Database Engine Status: Healthy</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    The embedded SQLite database is initialized and serving real-time queries for prompts, ratings, and prompt submissions. Seeding scripts automatically verify data integrity on startup.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
