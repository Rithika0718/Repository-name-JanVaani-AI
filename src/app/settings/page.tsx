'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import { useApp } from '@/lib/context';
import { LANGUAGE_LABELS, CATEGORY_LABELS, type Language, type IssueCategory } from '@/lib/types';
import {
  User,
  Bell,
  Globe,
  Link as LinkIcon,
  Tags,
  Users,
  Shield,
  Save,
  CheckCircle2,
} from 'lucide-react';

const settingsTabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'language', label: 'Language', icon: Globe },
  { id: 'integrations', label: 'Data Sources', icon: LinkIcon },
  { id: 'categories', label: 'Categories', icon: Tags },
  { id: 'team', label: 'Team', icon: Users },
];

export default function SettingsPage() {
  const { user, language, setLanguage } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h1>
          <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Manage your platform preferences and configuration
          </p>
        </div>
        <button onClick={handleSave} className="btn-primary text-[13px]" style={{ padding: '8px 20px' }}>
          {saved ? (
            <><CheckCircle2 size={14} /> Saved</>
          ) : (
            <><Save size={14} /> Save Changes</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Tabs */}
        <div className="card-elevated">
          <nav className="py-2">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-item w-full ${activeTab === tab.id ? 'active' : ''}`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="col-span-3 card-elevated px-6 py-5">
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Profile Settings</h2>
              <div className="flex items-start gap-6 mb-6">
                <div
                  className="w-20 h-20 rounded-xl flex items-center justify-center text-[24px] font-bold flex-shrink-0"
                  style={{ background: 'var(--bg-tertiary)', color: 'var(--accent-amber)', border: '1px solid var(--border-primary)' }}
                >
                  {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1">
                  <button className="btn-secondary text-[12px] mb-2" style={{ padding: '6px 12px' }}>
                    Change Avatar
                  </button>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>PNG or JPG, max 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>Full Name</label>
                  <input type="text" defaultValue={user.name} className="input-field" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>Email</label>
                  <input type="email" defaultValue={user.email} className="input-field" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>Role</label>
                  <select className="input-field" defaultValue={user.role}>
                    <option value="mp">Member of Parliament</option>
                    <option value="mla">Member of Legislative Assembly</option>
                    <option value="district_admin">District Administrator</option>
                    <option value="planning_officer">Planning Officer</option>
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>Constituency</label>
                  <input type="text" defaultValue={user.constituency} className="input-field" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>District</label>
                  <input type="text" defaultValue={user.district} className="input-field" />
                </div>
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>State</label>
                  <input type="text" defaultValue={user.state} className="input-field" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: 'Critical Alert Notifications', desc: 'Receive alerts for critical-priority submissions', defaultChecked: true },
                  { label: 'Daily Summary Email', desc: 'Daily digest of new submissions and updates', defaultChecked: true },
                  { label: 'Weekly Report', desc: 'Automated weekly constituency intelligence report', defaultChecked: true },
                  { label: 'AI Recommendation Alerts', desc: 'Notify when new AI recommendations are generated', defaultChecked: true },
                  { label: 'Project Status Updates', desc: 'Updates when project status changes', defaultChecked: false },
                  { label: 'SMS Notifications', desc: 'Critical alerts via SMS to registered number', defaultChecked: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b" style={{ borderColor: 'var(--border-secondary)' }}>
                    <div>
                      <p className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
                      <p className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                      <div className="w-10 h-5 rounded-full peer-checked:bg-[var(--accent-amber)] transition-colors" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}>
                        <div className="w-4 h-4 bg-white rounded-full transition-transform mt-[1px] ml-[1px] peer-checked:translate-x-5" />
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'language' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Language Settings</h2>
              <div>
                <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>Default Interface Language</label>
                <div className="grid grid-cols-3 gap-3">
                  {(Object.keys(LANGUAGE_LABELS) as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className="rounded-lg px-4 py-3 text-left transition-colors"
                      style={{
                        background: language === lang ? 'rgba(212, 149, 42, 0.1)' : 'var(--bg-tertiary)',
                        border: `1px solid ${language === lang ? 'rgba(212, 149, 42, 0.3)' : 'var(--border-primary)'}`,
                        color: language === lang ? 'var(--accent-amber)' : 'var(--text-secondary)',
                      }}
                    >
                      <p className="text-[14px] font-semibold">{LANGUAGE_LABELS[lang]}</p>
                      <p className="text-[11px] mt-0.5 capitalize" style={{ color: 'var(--text-muted)' }}>{lang}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>AI Translation Settings</label>
                <div className="space-y-2">
                  {[
                    { label: 'Auto-translate submissions to English', defaultChecked: true },
                    { label: 'Preserve original language text', defaultChecked: true },
                    { label: 'Generate bilingual reports', defaultChecked: false },
                  ].map((item, i) => (
                    <label key={i} className="flex items-center gap-3 py-2 cursor-pointer">
                      <input type="checkbox" defaultChecked={item.defaultChecked} style={{ accentColor: 'var(--accent-amber)' }} />
                      <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Data Source Integrations</h2>
              <div className="space-y-3">
                {[
                  { name: 'WhatsApp Business API', status: 'Connected', desc: 'Receive citizen submissions via WhatsApp', connected: true },
                  { name: 'Twitter / X API', status: 'Connected', desc: 'Monitor social media mentions and complaints', connected: true },
                  { name: 'Government Data Portal', status: 'Connected', desc: 'Infrastructure and demographic datasets', connected: true },
                  { name: 'SMS Gateway', status: 'Not Connected', desc: 'Receive submissions via SMS', connected: false },
                  { name: 'Email Integration', status: 'Not Connected', desc: 'Process email-based submissions', connected: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg px-4 py-4" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)' }}>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: item.connected ? 'rgba(34, 197, 94, 0.1)' : 'rgba(107, 114, 128, 0.1)' }}
                      >
                        <LinkIcon size={18} style={{ color: item.connected ? '#22c55e' : 'var(--text-muted)' }} />
                      </div>
                      <div>
                        <p className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>{item.name}</p>
                        <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                      </div>
                    </div>
                    <button className={item.connected ? 'btn-ghost text-[12px]' : 'btn-secondary text-[12px]'} style={{ padding: '6px 14px' }}>
                      {item.connected ? 'Manage' : 'Connect'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Issue Categories</h2>
              <p className="text-[13px] mb-4" style={{ color: 'var(--text-secondary)' }}>
                Manage the categories used for classifying citizen submissions. AI uses these categories for automatic classification.
              </p>
              <div className="space-y-2">
                {(Object.keys(CATEGORY_LABELS) as IssueCategory[]).map((cat) => (
                  <div key={cat} className="flex items-center justify-between rounded-lg px-4 py-3" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)' }}>
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-sm" style={{ background: cat === 'road_infrastructure' ? '#3b82f6' : cat === 'water_supply' ? '#06b6d4' : cat === 'electricity' ? '#f59e0b' : cat === 'healthcare' ? '#ef4444' : '#8b5cf6' }} />
                      <span className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{CATEGORY_LABELS[cat]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px]" style={{ color: 'var(--status-low)' }}>Active</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div>
              <h2 className="text-[16px] font-bold mb-5" style={{ color: 'var(--text-primary)' }}>Team Management</h2>
              <div className="space-y-2">
                {[
                  { name: 'Dr. K. Nandakumar', role: 'Member of Parliament', email: 'mp.coimbatore@gov.in', status: 'Owner' },
                  { name: 'R. Venkatesh', role: 'District Planning Officer', email: 'dpo.coimbatore@gov.in', status: 'Admin' },
                  { name: 'S. Priyanka', role: 'District Collector', email: 'dc.coimbatore@gov.in', status: 'Admin' },
                  { name: 'M. Karthikeyan', role: 'Block Development Officer', email: 'bdo.sulur@gov.in', status: 'Member' },
                  { name: 'L. Meenakshi', role: 'Data Analyst', email: 'analyst.cbe@gov.in', status: 'Member' },
                ].map((member, i) => (
                  <div key={i} className="flex items-center gap-4 rounded-lg px-4 py-3" style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-secondary)' }}>
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0"
                      style={{ background: 'var(--bg-elevated)', color: 'var(--accent-amber)', border: '1px solid var(--border-primary)' }}
                    >
                      {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <p className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>{member.name}</p>
                      <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{member.role}</p>
                    </div>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{member.email}</span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{
                        background: member.status === 'Owner' ? 'rgba(212, 149, 42, 0.1)' : member.status === 'Admin' ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-elevated)',
                        color: member.status === 'Owner' ? 'var(--accent-amber)' : member.status === 'Admin' ? '#3b82f6' : 'var(--text-muted)',
                      }}
                    >
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
              <button className="btn-secondary text-[13px] mt-4" style={{ padding: '8px 16px' }}>
                <Users size={14} /> Invite Team Member
              </button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
