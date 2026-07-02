'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/lib/context';
import { Sparkles, Eye, EyeOff, Shield, BarChart3, Map, MessageSquareText } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [email, setEmail] = useState('mp.coimbatore@gov.in');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('mp');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, role);
      router.push('/dashboard');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const highlights = [
    { icon: BarChart3, title: 'Real-time Analytics', desc: 'Monitor constituency performance with live KPIs and trend analysis' },
    { icon: Map, title: 'Geographic Intelligence', desc: 'Visualize demand patterns across villages and wards on interactive maps' },
    { icon: MessageSquareText, title: 'AI Copilot', desc: 'Get instant executive briefings and recommendations from AI' },
    { icon: Shield, title: 'Priority Scoring', desc: 'Data-driven project rankings for transparent development decisions' },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-primary)' }}>
      {/* Left Panel — Login Form */}
      <div className="w-[480px] flex flex-col justify-center items-center px-12 flex-shrink-0" style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-primary)' }}>
        <div className="w-full max-w-[360px]">
          <Link href="/" className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-amber)' }}>
              <Sparkles size={22} color="var(--text-inverse)" />
            </div>
            <div>
              <h1 className="text-[18px] font-bold" style={{ color: 'var(--text-primary)' }}>JanVaani AI</h1>
              <p className="text-[10px] font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                Official Access
              </p>
            </div>
          </Link>

          <h2 className="text-[24px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            Welcome back
          </h2>
          <p className="text-[14px] mb-8" style={{ color: 'var(--text-secondary)' }}>
            Sign in to access your constituency intelligence dashboard
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                Official Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="your.name@gov.in"
              />
            </div>

            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="input-field"
              >
                <option value="mp">Member of Parliament</option>
                <option value="mla">Member of Legislative Assembly</option>
                <option value="district_admin">District Administrator</option>
                <option value="planning_officer">Planning Officer</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded" style={{ accentColor: 'var(--accent-amber)' }} />
                <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>Remember me</span>
              </label>
              <a href="#" className="text-[13px] font-medium" style={{ color: 'var(--accent-amber)' }}>
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full justify-center"
              style={{ padding: '12px' }}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <p className="text-[12px] text-center mt-6" style={{ color: 'var(--text-muted)' }}>
            Citizen? <Link href="/submit" style={{ color: 'var(--accent-amber)' }} className="font-medium">Submit a concern here</Link>
          </p>
        </div>
      </div>

      {/* Right Panel — Platform Preview */}
      <div className="flex-1 flex items-center justify-center px-16">
        <div className="max-w-lg">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--accent-amber)' }}>
            Platform Capabilities
          </p>
          <h2 className="text-[28px] font-bold leading-tight mb-8" style={{ color: 'var(--text-primary)' }}>
            Everything you need to make data-driven constituency decisions
          </h2>
          <div className="space-y-5">
            {highlights.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(212, 149, 42, 0.1)', color: 'var(--accent-amber)' }}
                >
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            className="mt-8 rounded-lg px-4 py-3 text-[12px]"
            style={{ background: 'rgba(212, 149, 42, 0.06)', border: '1px solid rgba(212, 149, 42, 0.12)', color: 'var(--text-secondary)' }}
          >
            <strong style={{ color: 'var(--accent-amber)' }}>Demo Mode:</strong> You can sign in with any credentials to explore the platform.
          </div>
        </div>
      </div>
    </div>
  );
}
