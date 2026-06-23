// ============================================================
// JanVaani AI – Utility Functions
// ============================================================

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Priority, IssueCategory, SubmissionStatus } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number): string {
  if (value >= 10000000) return `${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toLocaleString('en-IN');
}

export function formatCurrency(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function timeAgo(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return formatDate(dateString);
}

export function getPriorityColor(priority: Priority): string {
  const colors: Record<Priority, string> = {
    critical: 'text-red-400 bg-red-400/10 border-red-400/20',
    high: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  };
  return colors[priority];
}

export function getPriorityDot(priority: Priority): string {
  const colors: Record<Priority, string> = {
    critical: 'bg-red-400',
    high: 'bg-orange-400',
    medium: 'bg-amber-400',
    low: 'bg-emerald-400',
  };
  return colors[priority];
}

export function getStatusColor(status: SubmissionStatus): string {
  const colors: Record<SubmissionStatus, string> = {
    pending: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    in_progress: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    resolved: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    escalated: 'text-red-400 bg-red-400/10 border-red-400/20',
  };
  return colors[status];
}

export function getStatusLabel(status: SubmissionStatus): string {
  const labels: Record<SubmissionStatus, string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    resolved: 'Resolved',
    escalated: 'Escalated',
  };
  return labels[status];
}

export function getCategoryColor(category: IssueCategory): string {
  const colors: Record<IssueCategory, string> = {
    road_infrastructure: '#3b82f6',
    water_supply: '#06b6d4',
    electricity: '#f59e0b',
    healthcare: '#ef4444',
    education: '#8b5cf6',
    sanitation: '#10b981',
    waste_management: '#84cc16',
    transportation: '#6366f1',
    agriculture: '#22c55e',
    public_safety: '#f97316',
    housing: '#ec4899',
    employment: '#14b8a6',
    other: '#6b7280',
  };
  return colors[category];
}

export function getPriorityScoreLabel(score: number): Priority {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

export function generateTicketId(): string {
  const prefix = 'JV';
  const year = new Date().getFullYear();
  const num = Math.floor(Math.random() * 90000) + 10000;
  return `${prefix}-${year}-${num}`;
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-red-400';
  if (score >= 60) return 'text-orange-400';
  if (score >= 40) return 'text-amber-400';
  return 'text-emerald-400';
}

export function getScoreBg(score: number): string {
  if (score >= 80) return 'bg-red-400/10 border-red-400/30';
  if (score >= 60) return 'bg-orange-400/10 border-orange-400/30';
  if (score >= 40) return 'bg-amber-400/10 border-amber-400/30';
  return 'bg-emerald-400/10 border-emerald-400/30';
}
