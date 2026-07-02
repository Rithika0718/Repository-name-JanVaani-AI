'use client';

import { useState, useRef, useEffect } from 'react';
import AppShell from '@/components/layout/AppShell';
import { findBestResponse, copilotResponses } from '@/lib/copilot-responses';
import {
  Send,
  Sparkles,
  User,
  RotateCcw,
  Copy,
  ThumbsUp,
  Zap,
} from 'lucide-react';
import { api } from '@/lib/api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const suggestedQueries = [
  'What are the top issues this month?',
  'Which villages require immediate intervention?',
  'Why is this project ranked first?',
  'What is the projected impact of this road upgrade?',
  'Generate constituency development report',
  'Generate meeting briefing',
  'Budget allocation suggestions',
];

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (query?: string) => {
    const text = query || input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await api.askCopilot(text);
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-reply`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.warn('Backend copilot API offline, falling back to local simulation.', err);
      const fallbackResponse = findBestResponse(text);
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-reply`,
        role: 'assistant',
        content: fallbackResponse
          ? fallbackResponse.response
          : `## Analysis Processing\n\nI've analyzed your query: "${text}"\n\nBased on the current constituency data for Coimbatore district:\n\n- **14,832** total citizen submissions processed\n- **47** priority projects identified\n- **23** active hotspots requiring attention\n\nFor a more specific analysis, try asking one of the suggested questions or provide more detail about what you'd like to explore.\n\n*Data sourced from JanVaani AI Intelligence Engine*`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderMarkdown = (content: string) => {
    // Simple markdown renderer for the copilot
    return content
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) {
          return <h2 key={i} className="text-[18px] font-bold mt-5 mb-2" style={{ color: 'var(--text-primary)' }}>{line.slice(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={i} className="text-[15px] font-semibold mt-4 mb-2" style={{ color: 'var(--text-primary)' }}>{line.slice(4)}</h3>;
        }
        if (line.startsWith('| ')) {
          // Table handling
          const cells = line.split('|').filter(Boolean).map(c => c.trim());
          if (cells.every(c => /^[-:]+$/.test(c))) return null; // separator row
          const isHeader = i > 0 && content.split('\n')[i + 1]?.includes('---');
          return (
            <div key={i} className="flex" style={{ background: isHeader ? 'var(--bg-tertiary)' : 'transparent' }}>
              {cells.map((cell, j) => (
                <div
                  key={j}
                  className={`flex-1 px-3 py-2 text-[12px] border-b ${isHeader ? 'font-semibold uppercase tracking-wider text-[10px]' : ''}`}
                  style={{
                    borderColor: 'var(--border-secondary)',
                    color: isHeader ? 'var(--text-muted)' : 'var(--text-secondary)',
                  }}
                >
                  {cell}
                </div>
              ))}
            </div>
          );
        }
        if (line.startsWith('- **') || line.startsWith('- ✅') || line.startsWith('- [ ]')) {
          return (
            <div key={i} className="flex items-start gap-2 py-0.5 ml-2">
              <span className="text-[12px] mt-0.5" style={{ color: 'var(--accent-amber)' }}>•</span>
              <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
            </div>
          );
        }
        if (/^\d+\.\s/.test(line)) {
          return (
            <div key={i} className="flex items-start gap-2 py-0.5 ml-2">
              <span className="text-[12px] font-bold mt-0.5" style={{ color: 'var(--accent-amber)' }}>{line.match(/^\d+/)?.[0]}.</span>
              <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: line.replace(/^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
            </div>
          );
        }
        if (line.startsWith('⚠️')) {
          return (
            <div key={i} className="rounded-lg px-3 py-2 my-1 text-[12px]" style={{ background: 'rgba(234, 179, 8, 0.06)', border: '1px solid rgba(234, 179, 8, 0.12)', color: '#fde047' }}>
              {line}
            </div>
          );
        }
        if (line.startsWith('---')) {
          return <hr key={i} className="my-3" style={{ borderColor: 'var(--border-secondary)' }} />;
        }
        if (line.startsWith('*') && line.endsWith('*') && !line.startsWith('**')) {
          return <p key={i} className="text-[11px] italic mt-2" style={{ color: 'var(--text-muted)' }}>{line.slice(1, -1)}</p>;
        }
        if (line.trim() === '') return <div key={i} className="h-2" />;
        return (
          <p key={i} className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }} dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-primary)">$1</strong>') }} />
        );
      });
  };

  return (
    <AppShell>
      <div className="flex flex-col h-[calc(100vh-3.5rem-3rem)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
          <div>
            <h1 className="text-[22px] font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Sparkles size={22} style={{ color: 'var(--accent-amber)' }} />
              AI Copilot
            </h1>
            <p className="text-[13px] mt-1" style={{ color: 'var(--text-muted)' }}>
              Ask questions, generate reports, and get executive briefings
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="btn-ghost text-[12px]"
            >
              <RotateCcw size={13} /> New Conversation
            </button>
          )}
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto rounded-xl mb-4" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }}>
          {messages.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center h-full px-8 py-12">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                style={{ background: 'rgba(212, 149, 42, 0.1)' }}
              >
                <Sparkles size={28} style={{ color: 'var(--accent-amber)' }} />
              </div>
              <h2 className="text-[20px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                Constituency Intelligence Copilot
              </h2>
              <p className="text-[14px] max-w-md text-center mb-8" style={{ color: 'var(--text-secondary)' }}>
                Ask questions about your constituency data, generate reports, or get AI-powered recommendations for development planning.
              </p>
              <div className="grid grid-cols-2 gap-2 max-w-2xl w-full">
                {suggestedQueries.map((query) => (
                  <button
                    key={query}
                    onClick={() => handleSend(query)}
                    className="text-left rounded-lg px-4 py-3 transition-all hover:border-[var(--border-accent)]"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}
                  >
                    <div className="flex items-start gap-2">
                      <Zap size={13} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--accent-amber)' }} />
                      <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        {query}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Messages */
            <div className="px-6 py-4 space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && (
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(212, 149, 42, 0.15)' }}
                    >
                      <Sparkles size={16} style={{ color: 'var(--accent-amber)' }} />
                    </div>
                  )}
                  <div
                    className={`rounded-xl px-4 py-3 ${msg.role === 'user' ? 'max-w-lg' : 'max-w-3xl flex-1'}`}
                    style={{
                      background: msg.role === 'user' ? 'var(--accent-amber)' : 'var(--bg-tertiary)',
                      color: msg.role === 'user' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    }}
                  >
                    {msg.role === 'user' ? (
                      <p className="text-[14px] font-medium">{msg.content}</p>
                    ) : (
                      <div className="copilot-message">
                        {renderMarkdown(msg.content)}
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t" style={{ borderColor: 'var(--border-secondary)' }}>
                          <button className="btn-ghost text-[11px]" style={{ padding: '4px 8px' }}>
                            <Copy size={11} /> Copy
                          </button>
                          <button className="btn-ghost text-[11px]" style={{ padding: '4px 8px' }}>
                            <ThumbsUp size={11} /> Helpful
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}
                    >
                      <User size={16} style={{ color: 'var(--text-muted)' }} />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(212, 149, 42, 0.15)' }}
                  >
                    <Sparkles size={16} style={{ color: 'var(--accent-amber)' }} />
                  </div>
                  <div className="rounded-xl px-4 py-3" style={{ background: 'var(--bg-tertiary)' }}>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full loading-pulse" style={{ background: 'var(--accent-amber)', animationDelay: '0s' }} />
                      <div className="w-2 h-2 rounded-full loading-pulse" style={{ background: 'var(--accent-amber)', animationDelay: '0.3s' }} />
                      <div className="w-2 h-2 rounded-full loading-pulse" style={{ background: 'var(--accent-amber)', animationDelay: '0.6s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="flex-shrink-0">
          {messages.length > 0 && (
            <div className="flex gap-2 mb-2 overflow-x-auto pb-1">
              {suggestedQueries.slice(0, 4).map((query) => (
                <button
                  key={query}
                  onClick={() => handleSend(query)}
                  className="text-[11px] whitespace-nowrap rounded-full px-3 py-1.5 transition-colors"
                  style={{
                    background: 'var(--bg-tertiary)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-primary)',
                  }}
                >
                  {query}
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about constituency data, generate reports, or request analysis..."
              className="input-field flex-1"
              style={{ height: '44px' }}
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="btn-primary"
              style={{ padding: '12px 20px', opacity: !input.trim() || isTyping ? 0.5 : 1 }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
