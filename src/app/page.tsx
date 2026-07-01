'use client';

import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Mic,
  Brain,
  Map,
  BarChart3,
  Shield,
  Users,
  MessageSquareText,
  TrendingUp,
  CheckCircle2,
  Globe,
  Zap,
  Target,
} from 'lucide-react';
import { useState, useEffect } from 'react';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <span className="stat-counter">
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

const features = [
  {
    icon: Mic,
    title: 'Multilingual Voice Input',
    description: 'Citizens submit complaints in 6 Indian languages through voice, text, images, or WhatsApp. AI transcribes and translates instantly.',
  },
  {
    icon: Brain,
    title: 'AI Understanding Engine',
    description: 'Automatic issue classification, sentiment analysis, urgency detection, and duplicate request identification powered by advanced AI.',
  },
  {
    icon: Map,
    title: 'Geographic Intelligence',
    description: 'Interactive heatmaps, demand hotspots, village-level insights, and infrastructure gap overlays on real constituency maps.',
  },
  {
    icon: BarChart3,
    title: 'Priority Scoring Engine',
    description: 'Every development project receives a dynamic 0-100 score based on citizen demand, population impact, budget efficiency, and policy alignment.',
  },
  {
    icon: MessageSquareText,
    title: 'AI Copilot for Leaders',
    description: 'Natural language interface for MPs and officials. Ask questions, generate reports, and receive executive-level briefings instantly.',
  },
  {
    icon: Target,
    title: 'Development Planning',
    description: 'Create development plans, compare projects, allocate budgets, track approvals, and forecast impact — all in one workspace.',
  },
];

const impactMetrics = [
  { value: 14832, suffix: '+', label: 'Citizen Submissions Processed' },
  { value: 47, suffix: '', label: 'Priority Projects Identified' },
  { value: 73, suffix: '%', label: 'Citizen Satisfaction Score' },
  { value: 284, suffix: 'K+', label: 'Population Reached' },
];

const successStories = [
  {
    title: 'Sulur Road Upgrade',
    category: 'Road Infrastructure',
    description: '847 citizen submissions drove the identification and fast-tracking of a critical 4.2 km road connecting villages to NH-47. Priority Score: 94/100.',
    impact: '5,400 direct beneficiaries',
    status: 'In Progress',
  },
  {
    title: 'Pollachi Water Network',
    category: 'Water Supply',
    description: 'AI detected a surge of 623 water complaints concentrated in East Zone, triggering emergency response and long-term pipeline project.',
    impact: '8,200 residents served',
    status: 'Approved',
  },
  {
    title: 'Mettupalayam PHC Revival',
    category: 'Healthcare',
    description: 'Platform flagged 4-month doctor vacancy at PHC serving tribal population. Escalated to district level within 48 hours of AI alert.',
    impact: '12,500 beneficiaries',
    status: 'Approved',
  },
];

export default function LandingPage() {
  return (
    <div className="landing-gradient min-h-screen">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-4 border-b" style={{ borderColor: 'var(--border-secondary)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-amber)' }}>
            <Sparkles size={20} color="var(--text-inverse)" />
          </div>
          <div>
            <span className="text-[16px] font-bold" style={{ color: 'var(--text-primary)' }}>JanVaani AI</span>
            <span className="text-[10px] ml-2 font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              Constituency Intelligence
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>Features</a>
          <a href="#impact" className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>Impact</a>
          <a href="#stories" className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>Case Studies</a>
          <Link href="/submit" className="btn-secondary text-[13px]" style={{ padding: '8px 16px' }}>
            Citizen Portal
          </Link>
          <Link href="/login" className="btn-primary text-[13px]" style={{ padding: '8px 20px' }}>
            Official Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-8 pt-24 pb-20 text-center max-w-5xl mx-auto">
        <div className="hero-glow left-1/2 top-0 -translate-x-1/2" />
        <div className="relative">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-[12px] font-semibold"
            style={{
              background: 'rgba(212, 149, 42, 0.08)',
              color: 'var(--accent-amber)',
              border: '1px solid rgba(212, 149, 42, 0.2)',
            }}
          >
            <Zap size={13} />
            Powered by Advanced AI Intelligence
          </div>
          <h1
            className="text-[52px] font-extrabold leading-[1.1] tracking-tight mb-6"
            style={{ color: 'var(--text-primary)' }}
          >
            Powering Data-Driven
            <br />
            <span style={{ color: 'var(--accent-amber)' }}>Constituency Development</span>
          </h1>
          <p className="text-[18px] max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Transform citizen voices into actionable development priorities using AI-driven intelligence.
            Built for Members of Parliament, MLAs, and district administrators.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/submit" className="btn-primary text-[15px]" style={{ padding: '14px 32px' }}>
              Submit a Concern
              <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="btn-secondary text-[15px]" style={{ padding: '14px 32px' }}>
              Access Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="px-8 py-16 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--accent-amber)' }}>
              The Challenge
            </p>
            <h2 className="text-[32px] font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
              Traditional constituency management is broken
            </h2>
            <p className="text-[15px] leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              MPs and MLAs receive thousands of citizen requests through fragmented channels —
              phone calls, letters, social media, and in-person meetings. Without systematic
              analysis, critical issues get buried, resources are misallocated, and citizens
              lose trust in the development process.
            </p>
            <div className="space-y-3">
              {['Scattered feedback with no central tracking', 'No data-driven prioritization of development needs', 'Limited visibility into geographic demand patterns', 'Reactive decision-making instead of proactive planning'].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(239, 68, 68, 0.1)' }}>
                    <span className="text-[10px]" style={{ color: 'var(--status-critical)' }}>✕</span>
                  </div>
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            className="rounded-xl p-8"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }}
          >
            <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--status-low)' }}>
              The Solution
            </p>
            <h3 className="text-[24px] font-bold leading-tight mb-4" style={{ color: 'var(--text-primary)' }}>
              JanVaani AI transforms every citizen voice into data
            </h3>
            <div className="space-y-3">
              {[
                'Collect feedback via voice, text, image, WhatsApp in 6 languages',
                'AI classifies, translates, and detects urgency automatically',
                'Geographic heatmaps reveal demand hotspots in real-time',
                'Priority scoring engine ranks development projects by impact',
                'AI Copilot generates executive briefings on demand',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--status-low)' }} />
                  <span className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-8 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--accent-amber)' }}>
            Platform Capabilities
          </p>
          <h2 className="text-[32px] font-bold" style={{ color: 'var(--text-primary)' }}>
            End-to-end constituency intelligence
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                style={{ background: 'rgba(212, 149, 42, 0.1)', color: 'var(--accent-amber)' }}
              >
                <feature.icon size={22} />
              </div>
              <h3 className="text-[16px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                {feature.title}
              </h3>
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact Metrics */}
      <section id="impact" className="px-8 py-20" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--accent-amber)' }}>
            Platform Impact
          </p>
          <h2 className="text-[32px] font-bold mb-12" style={{ color: 'var(--text-primary)' }}>
            Measurable outcomes, real impact
          </h2>
          <div className="grid grid-cols-4 gap-8">
            {impactMetrics.map((metric, i) => (
              <div key={i}>
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
                <p className="text-[13px] font-medium mt-2" style={{ color: 'var(--text-secondary)' }}>
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="stories" className="px-8 py-16 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--accent-amber)' }}>
            Case Studies
          </p>
          <h2 className="text-[32px] font-bold" style={{ color: 'var(--text-primary)' }}>
            From citizen voice to development action
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-5">
          {successStories.map((story, i) => (
            <div key={i} className="feature-card">
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                  style={{ background: 'rgba(212, 149, 42, 0.1)', color: 'var(--accent-amber)' }}
                >
                  {story.category}
                </span>
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                  style={{
                    background: story.status === 'In Progress' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                    color: story.status === 'In Progress' ? '#3b82f6' : '#22c55e',
                  }}
                >
                  {story.status}
                </span>
              </div>
              <h3 className="text-[16px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                {story.title}
              </h3>
              <p className="text-[13px] leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {story.description}
              </p>
              <div
                className="flex items-center gap-2 pt-3 text-[12px] font-semibold"
                style={{ borderTop: '1px solid var(--border-primary)', color: 'var(--status-low)' }}
              >
                <Users size={14} />
                {story.impact}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-20 text-center">
        <div
          className="max-w-3xl mx-auto rounded-2xl p-12"
          style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
          }}
        >
          <Globe size={40} className="mx-auto mb-6" style={{ color: 'var(--accent-amber)' }} />
          <h2 className="text-[28px] font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Ready to transform your constituency?
          </h2>
          <p className="text-[15px] mb-8 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Join the growing network of elected representatives using AI-powered intelligence
            to deliver better governance outcomes for their citizens.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/login" className="btn-primary text-[15px]" style={{ padding: '14px 32px' }}>
              Get Started
              <ArrowRight size={18} />
            </Link>
            <Link href="/submit" className="btn-secondary text-[15px]" style={{ padding: '14px 32px' }}>
              Try Citizen Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="px-8 py-8 border-t"
        style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-landing)' }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'var(--accent-amber)' }}>
              <Sparkles size={14} color="var(--text-inverse)" />
            </div>
            <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              JanVaani AI
            </span>
          </div>
          <div className="flex items-center gap-6 text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>Constituency Intelligence Platform</span>
            <span>•</span>
            <span>Built for Indian Governance</span>
            <span>•</span>
            <span>© 2026 JanVaani AI</span>
          </div>
          <div className="flex items-center gap-4 text-[12px]">
            <a href="#" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
