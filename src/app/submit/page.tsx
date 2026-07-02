'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useApp } from '@/lib/context';
import { villages, blocks } from '@/lib/data';
import { LANGUAGE_LABELS, CATEGORY_LABELS, type Language, type IssueCategory } from '@/lib/types';
import { generateTicketId } from '@/lib/utils';
import { api } from '@/lib/api';
import {
  Sparkles,
  Mic,
  MicOff,
  FileText,
  Image as ImageIcon,
  Send,
  MapPin,
  Globe,
  CheckCircle2,
  ArrowLeft,
  Upload,
  X,
} from 'lucide-react';

export default function SubmitPage() {
  const { addSubmission } = useApp();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [selectedBlock, setSelectedBlock] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [language, setLanguage] = useState<Language>('english');
  const [inputTab, setInputTab] = useState<'voice' | 'text' | 'image'>('text');
  const [textInput, setTextInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcribedText, setTranscribedText] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [detectedCategory, setDetectedCategory] = useState<IssueCategory | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredVillages = selectedBlock
    ? villages.filter(v => v.block === selectedBlock)
    : villages;

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);

    // Simulate recording for 5 seconds
    setTimeout(() => {
      handleStopRecording();
    }, 5000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    // Simulate transcription
    setTranscribedText(
      'The main road connecting our village to the highway has been severely damaged for over 6 months. Heavy trucks have created deep potholes making it dangerous for two-wheelers and school buses.'
    );
    setDetectedCategory('road_infrastructure');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTextChange = (text: string) => {
    setTextInput(text);
    // Simulate AI category detection
    if (text.length > 30) {
      const lowerText = text.toLowerCase();
      if (lowerText.includes('road') || lowerText.includes('pothole') || lowerText.includes('bridge')) {
        setDetectedCategory('road_infrastructure');
      } else if (lowerText.includes('water') || lowerText.includes('borewell') || lowerText.includes('pipe')) {
        setDetectedCategory('water_supply');
      } else if (lowerText.includes('power') || lowerText.includes('electric') || lowerText.includes('light')) {
        setDetectedCategory('electricity');
      } else if (lowerText.includes('hospital') || lowerText.includes('doctor') || lowerText.includes('health')) {
        setDetectedCategory('healthcare');
      } else if (lowerText.includes('school') || lowerText.includes('education') || lowerText.includes('teacher')) {
        setDetectedCategory('education');
      } else {
        setDetectedCategory('sanitation');
      }
    } else {
      setDetectedCategory(null);
    }
  };

  const handleSubmit = async () => {
    const content = inputTab === 'voice' ? transcribedText : textInput;
    if (!content && !uploadedImage) return;
    if (!selectedVillage) return;

    setIsProcessing(true);
    try {
      const fd = new FormData();
      fd.append('citizen_name', 'Citizen User');
      fd.append('phone', '+91 9876543210');
      fd.append('village_id', selectedVillage);
      const villageObj = villages.find(v => v.id === selectedVillage)!;
      fd.append('ward', `Ward ${Math.floor(Math.random() * villageObj.wardCount) + 1}`);
      fd.append('language', language);
      fd.append('input_method', inputTab);
      fd.append('original_text', content);
      
      if (imageFile) {
        fd.append('image_file', imageFile);
      }
      if (audioFile) {
        fd.append('audio_file', audioFile);
      }
      
      const result = await api.createComplaint(fd);
      addSubmission(result);
      setTicketId(result.ticketId);
      setIsProcessing(false);
      setStep('success');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error submitting concern');
      setIsProcessing(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="text-center max-w-md">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(34, 197, 94, 0.1)' }}
          >
            <CheckCircle2 size={40} style={{ color: 'var(--status-low)' }} />
          </div>
          <h1 className="text-[28px] font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Submission Received
          </h1>
          <p className="text-[15px] mb-2" style={{ color: 'var(--text-secondary)' }}>
            Your concern has been successfully submitted and is being processed by our AI engine.
          </p>
          <div
            className="inline-block px-6 py-3 rounded-lg mt-4 mb-8"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }}
          >
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
              Ticket ID
            </p>
            <p className="text-[22px] font-bold tracking-wider" style={{ color: 'var(--accent-amber)' }}>
              {ticketId}
            </p>
          </div>
          <div className="space-y-3 text-left mb-8" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', borderRadius: '10px', padding: '16px 20px' }}>
            <p className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              AI Processing Status
            </p>
            {['Speech-to-Text Conversion', 'Language Detection & Translation', 'Issue Classification', 'Urgency Assessment', 'Geographic Mapping'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 size={14} style={{ color: 'var(--status-low)' }} />
                <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                <span className="ml-auto text-[11px] font-semibold" style={{ color: 'var(--status-low)' }}>Complete</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4">
            <button onClick={() => { setStep('form'); setTextInput(''); setTranscribedText(''); setUploadedImage(null); setDetectedCategory(null); }} className="btn-primary">
              Submit Another
            </button>
            <Link href="/dashboard" className="btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 border-b" style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-secondary)' }}>
        <div className="flex items-center gap-3">
          <Link href="/" className="btn-ghost" style={{ padding: '6px' }}>
            <ArrowLeft size={18} />
          </Link>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-amber)' }}>
            <Sparkles size={16} color="var(--text-inverse)" />
          </div>
          <div>
            <span className="text-[15px] font-bold" style={{ color: 'var(--text-primary)' }}>JanVaani AI</span>
            <span className="text-[10px] ml-2 font-medium uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              Citizen Portal
            </span>
          </div>
        </div>
        <Link href="/login" className="btn-secondary text-[13px]" style={{ padding: '8px 16px' }}>
          Official Login
        </Link>
      </header>

      <div className="max-w-3xl mx-auto px-8 py-10">
        <div className="text-center mb-8">
          <h1 className="text-[28px] font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Submit Your Concern
          </h1>
          <p className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            Share your feedback, complaints, or suggestions. We support voice, text, and image submissions in 6 languages.
          </p>
        </div>

        <div className="space-y-6">
          {/* Location & Language Row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={12} className="inline mr-1" />
                Block
              </label>
              <select
                value={selectedBlock}
                onChange={(e) => { setSelectedBlock(e.target.value); setSelectedVillage(''); }}
                className="input-field text-[13px]"
              >
                <option value="">Select Block</option>
                {blocks.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                <MapPin size={12} className="inline mr-1" />
                Village / Town
              </label>
              <select
                value={selectedVillage}
                onChange={(e) => setSelectedVillage(e.target.value)}
                className="input-field text-[13px]"
              >
                <option value="">Select Village</option>
                {filteredVillages.map(v => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-wider block mb-2" style={{ color: 'var(--text-muted)' }}>
                <Globe size={12} className="inline mr-1" />
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="input-field text-[13px]"
              >
                {(Object.keys(LANGUAGE_LABELS) as Language[]).map(lang => (
                  <option key={lang} value={lang}>{LANGUAGE_LABELS[lang]}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Input Method Tabs */}
          <div>
            <label className="text-[12px] font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--text-muted)' }}>
              How would you like to submit?
            </label>
            <div className="tab-group" style={{ display: 'inline-flex' }}>
              {[
                { id: 'voice' as const, icon: Mic, label: 'Voice Recording' },
                { id: 'text' as const, icon: FileText, label: 'Text' },
                { id: 'image' as const, icon: ImageIcon, label: 'Image Upload' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setInputTab(tab.id)}
                  className={`tab-item flex items-center gap-2 ${inputTab === tab.id ? 'active' : ''}`}
                >
                  <tab.icon size={14} />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div
            className="rounded-xl p-6"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)' }}
          >
            {inputTab === 'voice' && (
              <div className="text-center py-8">
                {isRecording ? (
                  <>
                    <div className="flex items-center justify-center gap-1.5 mb-6 h-12">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <div
                          key={i}
                          className="waveform-bar"
                          style={{ animationDelay: `${i * 0.05}s`, height: `${8 + Math.random() * 24}px` }}
                        />
                      ))}
                    </div>
                    <p className="text-[24px] font-bold tabular-nums mb-2" style={{ color: 'var(--status-critical)' }}>
                      {Math.floor(recordingTime / 60).toString().padStart(2, '0')}:{(recordingTime % 60).toString().padStart(2, '0')}
                    </p>
                    <p className="text-[13px] mb-6" style={{ color: 'var(--text-secondary)' }}>Recording in progress...</p>
                    <button onClick={handleStopRecording} className="btn-primary" style={{ background: 'var(--status-critical)' }}>
                      <MicOff size={18} />
                      Stop Recording
                    </button>
                  </>
                ) : transcribedText ? (
                  <>
                    <CheckCircle2 size={32} className="mx-auto mb-3" style={{ color: 'var(--status-low)' }} />
                    <p className="text-[14px] font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                      Transcription Complete
                    </p>
                    <div
                      className="text-left rounded-lg p-4 mb-4"
                      style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-primary)' }}
                    >
                      <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {transcribedText}
                      </p>
                    </div>
                    <button onClick={() => { setTranscribedText(''); handleStartRecording(); }} className="btn-secondary text-[13px]">
                      Record Again
                    </button>
                  </>
                ) : (
                  <>
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                      style={{ background: 'rgba(212, 149, 42, 0.1)' }}
                    >
                      <Mic size={32} style={{ color: 'var(--accent-amber)' }} />
                    </div>
                    <p className="text-[15px] font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                      Tap to start recording
                    </p>
                    <p className="text-[13px] mb-6" style={{ color: 'var(--text-muted)' }}>
                      Speak clearly in your preferred language
                    </p>
                    <button onClick={handleStartRecording} className="btn-primary">
                      <Mic size={18} />
                      Start Recording
                    </button>
                  </>
                )}
              </div>
            )}

            {inputTab === 'text' && (
              <div>
                <textarea
                  value={textInput}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="Describe your concern, complaint, or suggestion in detail..."
                  className="input-field resize-none"
                  style={{ minHeight: '160px', lineHeight: '1.6' }}
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {textInput.length} characters
                  </span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Minimum 30 characters for AI classification
                  </span>
                </div>
              </div>
            )}

            {inputTab === 'image' && (
              <div className="text-center py-6">
                {uploadedImage ? (
                  <div className="relative inline-block">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="max-h-[200px] rounded-lg"
                      style={{ border: '1px solid var(--border-primary)' }}
                    />
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: 'var(--status-critical)', color: 'white' }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ) : (
                  <div
                    className="rounded-xl p-10 cursor-pointer"
                    style={{ border: '2px dashed var(--border-primary)' }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={32} className="mx-auto mb-3" style={{ color: 'var(--text-muted)' }} />
                    <p className="text-[14px] font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                      Click to upload or drag and drop
                    </p>
                    <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      PNG, JPG, or JPEG up to 10MB
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                )}
                {uploadedImage && (
                  <textarea
                    value={textInput}
                    onChange={(e) => handleTextChange(e.target.value)}
                    placeholder="Add a description of the issue shown in the image..."
                    className="input-field resize-none mt-4"
                    style={{ minHeight: '80px', lineHeight: '1.6' }}
                  />
                )}
              </div>
            )}
          </div>

          {/* AI Category Detection */}
          {detectedCategory && (
            <div
              className="flex items-center gap-3 rounded-lg px-4 py-3"
              style={{ background: 'rgba(212, 149, 42, 0.06)', border: '1px solid rgba(212, 149, 42, 0.15)' }}
            >
              <Sparkles size={16} style={{ color: 'var(--accent-amber)' }} />
              <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                AI detected category:
              </span>
              <span className="text-[13px] font-semibold" style={{ color: 'var(--accent-amber)' }}>
                {CATEGORY_LABELS[detectedCategory]}
              </span>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={isProcessing || (!textInput && !transcribedText && !uploadedImage) || !selectedVillage}
            className="btn-primary w-full justify-center text-[15px]"
            style={{
              padding: '14px',
              opacity: isProcessing || (!textInput && !transcribedText && !uploadedImage) || !selectedVillage ? 0.5 : 1,
              cursor: isProcessing || (!textInput && !transcribedText && !uploadedImage) || !selectedVillage ? 'not-allowed' : 'pointer',
            }}
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing with AI...
              </>
            ) : (
              <>
                <Send size={18} />
                Submit Concern
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
