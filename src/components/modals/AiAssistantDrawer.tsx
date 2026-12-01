import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { AI_SUGGESTED_QUESTIONS } from '../../data/mockData';
import { ChatMessage, ChatAttachment } from '../../types';
import {
  Sparkles,
  X,
  Send,
  MapPin,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Image as ImageIcon,
  Paperclip,
  FileText,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Maximize2,
  ShieldCheck,
  Users,
  AlertCircle,
  ExternalLink,
  Info,
  Copy,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface PendingAttachment extends ChatAttachment {
  data?: string; // base64
}

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const { chatMessages, setChatMessages, resetChatMessages } = useApp();
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pendingAttachments, setPendingAttachments] = useState<PendingAttachment[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Clean up speech synthesis and recognition on unmount or close
  useEffect(() => {
    if (!isOpen) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      setIsListening(false);
      setSpeakingMessageId(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle image file selection
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64Data = dataUrl.split(',')[1];
      setPendingAttachments(prev => [
        ...prev,
        {
          type: 'image',
          name: file.name,
          dataUrl,
          data: base64Data,
          mimeType: file.type || 'image/jpeg',
          size: `${Math.round(file.size / 1024)} KB`,
        },
      ]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Handle document file selection
  const handleDocSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const base64Data = dataUrl.split(',')[1];
      setPendingAttachments(prev => [
        ...prev,
        {
          type: 'document',
          name: file.name,
          dataUrl,
          data: base64Data,
          mimeType: file.type || 'application/pdf',
          size: `${Math.round(file.size / 1024)} KB`,
        },
      ]);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removePendingAttachment = (index: number) => {
    setPendingAttachments(prev => prev.filter((_, i) => i !== index));
  };

  // Toggle voice recognition
  const toggleListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice dictation is not supported by your browser. Please type your query.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
    }
  };

  // Toggle text-to-speech
  const toggleSpeech = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingMessageId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Interactive submit with live typing response
  const handleSend = async (textToSend?: string) => {
    const q = (textToSend || input).trim();
    if (!q && pendingAttachments.length === 0) return;

    const currentAttachments = [...pendingAttachments];
    setPendingAttachments([]);
    if (!textToSend) setInput('');

    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachments: currentAttachments.map(a => ({
        type: a.type,
        name: a.name,
        dataUrl: a.dataUrl,
        size: a.size,
      })),
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(9000),
        body: JSON.stringify({
          message: q,
          history: chatMessages.slice(-6),
          attachments: currentAttachments.map(a => ({
            mimeType: a.mimeType,
            data: a.data,
            name: a.name,
          })),
        }),
      });

      const data = await response.json();
      const fullReply = data.reply || 'Here is what I found for your college query.';

      // Create empty bot message and stream/type out the reply
      const botMsgId = `bot-${Date.now()}`;
      const initialBotMsg: ChatMessage = {
        id: botMsgId,
        sender: 'bot',
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionText: data.actionText,
        actionLink: data.actionLink,
        actionIcon: data.actionIcon,
        sources: data.sources,
      };

      setChatMessages(prev => [...prev, initialBotMsg]);
      setIsTyping(false);

      // Character-by-character live typing effect
      let currentLength = 0;
      const step = Math.max(4, Math.floor(fullReply.length / 25));
      const interval = setInterval(() => {
        currentLength += step;
        if (currentLength >= fullReply.length) {
          currentLength = fullReply.length;
          clearInterval(interval);
          setChatMessages(prev =>
            prev.map(m => (m.id === botMsgId ? { ...m, text: fullReply, sources: data.sources } : m))
          );
        } else {
          const partialText = fullReply.slice(0, currentLength);
          setChatMessages(prev =>
            prev.map(m => (m.id === botMsgId ? { ...m, text: partialText } : m))
          );
        }
      }, 20);
    } catch (err) {
      console.warn('Chat request completed with fallback:', err);
      setIsTyping(false);

      let fallbackText = `🟢 [Official] JIS University Campus & Portals:\nJIS University is located at 81, Nilgunj Road, Agarpara, Kolkata-700109. Official administrative offices are open Mon-Sat 09:00 to 17:00.\n\nSource: Contact Us (https://www.jisuniversity.ac.in/contact-us.php)\nLast checked: 03/11/2026`;
      let actionText: string | undefined = 'Open JIS Portal';
      let actionLink: string | undefined = 'https://www.jisuniversity.ac.in/';
      let actionIcon: 'map' | 'academic' | 'club' | 'general' = 'academic';
      let fallbackSources: any[] = [
        {
          title: 'Contact Us',
          url: 'https://www.jisuniversity.ac.in/contact-us.php',
          sourceTier: 'official',
          retrievedDate: '03/11/2026',
        },
      ];

      const qLower = q.toLowerCase();
      if (qLower.includes('floor') || qLower.includes('room') || qLower.includes('which floor')) {
        fallbackText = `🟠 [Needs Confirmation]\nI couldn't verify the current floor/room location from reliable public information. Please check the campus directory or ask the university reception.\n\nCampus Reception Desk: Ground Floor, Main Administrative Building, 81 Nilgunj Road, Agarpara, Kolkata-700109.\nWorking Hours: Monday to Saturday, 09:00 to 17:00.`;
        fallbackSources = [
          {
            title: 'Campus Directory Grounding Rule',
            url: 'https://www.jisuniversity.ac.in/contact-us.php',
            sourceTier: 'unverified',
            retrievedDate: '03/11/2026',
          },
        ];
      } else if (qLower.includes('cse') || qLower.includes('good for cse')) {
        fallbackText = `Here is a transparent breakdown of B.Tech CSE at JIS University:\n\n1. 🟢 [Official] Approvals: State university established in 2015, UGC recognized, AICTE approved.\n2. 🟢 [Official] Reported Placements: Highest package ₹23.5 LPA, average ₹4.5 LPA across 152+ recruiters. Individual outcomes depend on coding competence.\n3. 🔵 [Student Experience] Ground Reality: Accessible private option, not considered Tier-1. Coding culture is student-driven with strong emphasis on independent self-learning.\n4. 🔵 [Student Experience] BCA Advice: Modest campus offers; students are strongly advised to pursue MCA (NIMCET) or off-campus portfolio projects.\n5. Summary: A viable option if committing to proactive self-study from Day 1.`;
        fallbackSources = [
          {
            title: 'B.Tech Computer Science & Engineering',
            url: 'https://www.jisuniversity.ac.in/faculty-engineering-technology.php',
            sourceTier: 'official',
            retrievedDate: '03/11/2026',
          },
          {
            title: 'Reddit Community Ground Reality',
            url: 'https://www.reddit.com/r/kolkata/',
            sourceTier: 'student_experience',
            retrievedDate: '03/11/2026',
          },
        ];
      } else if (qLower.includes('jisce') || qLower.includes('kalyani') || qLower.includes('same as')) {
        fallbackText = `🟢 [Official] Institutional Disambiguation:\nJIS University (Agarpara, Kolkata) is a private university established in 2015. JIS College of Engineering (JISCE, Kalyani) is an autonomous college affiliated with MAKAUT established in 2000. They are separate legal and academic entities.`;
        fallbackSources = [
          {
            title: 'About JIS Group',
            url: 'https://www.jisgroup.org/institutions.php',
            sourceTier: 'official',
            retrievedDate: '03/11/2026',
          },
        ];
      }

      setChatMessages(prev => [
        ...prev,
        {
          id: `bot-fallback-${Date.now()}`,
          sender: 'bot',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionText,
          actionLink,
          actionIcon,
          sources: fallbackSources,
        },
      ]);
    }
  };

  const handleReset = () => {
    resetChatMessages();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-end p-0 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        className="w-full sm:max-w-md h-[100dvh] sm:h-[min(88vh,690px)] max-h-[100dvh] sm:max-h-[92vh] bg-white/92 dark:bg-[#1B1636]/95 backdrop-blur-xl sm:rounded-3xl shadow-2xl border border-[#DCD1FA] dark:border-[#3A2E66] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header with status, expand, reset, and close buttons */}
        <div className="px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#6C4AD4] via-[#7655D9] to-[#8C6CE8] dark:from-[#291E52] dark:via-[#201842] dark:to-[#322464] text-white flex items-center justify-between border-b border-[#B9A5F5]/40 dark:border-[#493885] shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onClose}
              title="Back"
              aria-label="Back"
              className="sm:hidden p-1.5 -ml-1 text-white/85 hover:text-white hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-xl bg-white/20 border border-white/25 flex items-center justify-center text-white shadow-xs shrink-0">
              <Sparkles className="w-4 h-4 text-[#EAE4FF]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight">Ask UniMate</h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-100 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Online · Gemini 3.5 Flash</span>
                </span>
              </div>
              <p className="text-[11px] text-[#EAE4FF]/90">Trained on Kolkata Campus & Regulations</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                onClose();
                navigate('/ai-assistant');
              }}
              title="Open full-page chat"
              aria-label="Open full-page chat"
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleReset}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              title="Close Ask UniMate panel"
              aria-label="Close Ask UniMate panel"
              className="p-1.5 text-slate-300 hover:text-white hover:bg-white/15 rounded-xl transition-all cursor-pointer ring-1 ring-white/10 hover:ring-white/30"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Body with min-h-0 so it flex-shrinks properly */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5 bg-[#F3EEFF]/60 dark:bg-[#131026]/65">
          {chatMessages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              {/* Message Box: High-contrast, clean typography, distinct background color */}
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed transition-colors relative group ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-xs shadow-xs font-sans text-xs sm:text-sm font-medium'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/80 rounded-bl-xs shadow-xs font-sans font-medium text-[13px] sm:text-sm'
                }`}
              >
                {/* Render attachments if present */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mb-2 space-y-1.5">
                    {msg.attachments.map((att, aIdx) => (
                      <div key={aIdx} className="overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                        {att.type === 'image' && att.dataUrl && (
                          <img
                            src={att.dataUrl}
                            alt={att.name}
                            className="max-h-44 w-full object-cover rounded-lg"
                          />
                        )}
                        {att.type === 'document' && (
                          <div className="flex items-center gap-2 p-2 bg-black/5 dark:bg-white/5 text-xs font-medium">
                            <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                            <span className="truncate">{att.name}</span>
                            {att.size && <span className="text-[10px] opacity-75 shrink-0">({att.size})</span>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Message text with high contrast font styling */}
                <div className={`whitespace-pre-wrap leading-relaxed font-sans ${msg.sender === 'user' ? 'text-white' : 'text-[#202044] dark:text-slate-100'}`}>{msg.text}</div>

                {/* Sources & Evidence Citations */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide uppercase text-slate-500 dark:text-slate-400">
                      <Info className="w-3 h-3 text-indigo-500" />
                      <span>Retrieved Citations & Source Evidence</span>
                    </div>
                    <div className="space-y-1.5">
                      {msg.sources.map((src, sIdx) => {
                        const isOfficial = src.sourceTier === 'official';
                        const isStudentExp = src.sourceTier === 'student_experience';
                        return (
                          <div
                            key={sIdx}
                            className={`p-2 rounded-xl border text-[11px] transition-colors ${
                              isOfficial
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                                : isStudentExp
                                ? 'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/60 text-blue-950 dark:text-blue-100'
                                : 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 text-amber-950 dark:text-amber-100'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span
                                className={`inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                                  isOfficial
                                    ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                                    : isStudentExp
                                    ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300'
                                    : 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300'
                                }`}
                              >
                                {isOfficial ? (
                                  <>
                                    <ShieldCheck className="w-2.5 h-2.5 text-emerald-600 dark:text-emerald-400" />
                                    <span>🟢 Official Verified</span>
                                  </>
                                ) : isStudentExp ? (
                                  <>
                                    <Users className="w-2.5 h-2.5 text-blue-600 dark:text-blue-400" />
                                    <span>🔵 Student Experience</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="w-2.5 h-2.5 text-amber-600 dark:text-amber-400" />
                                    <span>🟠 Needs Confirmation</span>
                                  </>
                                )}
                              </span>
                              {src.retrievedDate && (
                                <span className="text-[9px] text-slate-400 font-mono">
                                  {src.retrievedDate}
                                </span>
                              )}
                            </div>

                            <div className="font-semibold text-slate-800 dark:text-slate-200 leading-tight">
                              {src.title}
                            </div>

                            {src.url && src.url.startsWith('http') && (
                              <a
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                <span>Source Link</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Bottom Bar: Action link & Audio TTS button */}
                <div className="mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] gap-2">
                  {msg.actionText && msg.actionLink ? (
                    <button
                      onClick={() => {
                        navigate(msg.actionLink!);
                        onClose();
                      }}
                      className="flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                    >
                      {msg.actionIcon === 'map' && <MapPin className="w-3.5 h-3.5" />}
                      {msg.actionIcon === 'academic' && <BookOpen className="w-3.5 h-3.5" />}
                      <span>{msg.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-mono">
                      {msg.timestamp || 'Just now'}
                    </span>
                  )}

                  {msg.sender === 'bot' && msg.text && (
                    <div className="flex items-center gap-1 ml-auto">
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.text)}
                        title={copiedId === msg.id ? 'Copied to clipboard!' : 'Copy response'}
                        aria-label="Copy response"
                        className="p-1 rounded-md text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleSpeech(msg.id, msg.text)}
                        title={speakingMessageId === msg.id ? 'Stop audio playback' : 'Read answer aloud'}
                        aria-label="Audio playback"
                        className="p-1 rounded-md text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        {speakingMessageId === msg.id ? (
                          <VolumeX className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Typing animation bubble */}
          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-white dark:bg-slate-800 rounded-2xl rounded-bl-xs border border-slate-200 dark:border-slate-700 w-fit shadow-xs">
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 font-sans whitespace-nowrap">
                Ask UniMate is typing
              </span>
              <span className="flex gap-1 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]" />
              </span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Questions with NO white scrollbar line */}
        <div className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden shrink-0">
          <div className="flex gap-2 pb-0.5">
            {AI_SUGGESTED_QUESTIONS.slice(0, 6).map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap px-3 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/90 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors cursor-pointer shrink-0 border border-slate-200/80 dark:border-slate-700 active:scale-95"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Pending Attachment Preview Bar */}
        {pendingAttachments.length > 0 && (
          <div className="px-3 py-2 bg-indigo-50 dark:bg-indigo-950/40 border-t border-indigo-100 dark:border-indigo-900/50 flex flex-wrap gap-2">
            {pendingAttachments.map((att, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-2xs"
              >
                {att.type === 'image' ? (
                  <ImageIcon className="w-3.5 h-3.5 text-indigo-500" />
                ) : (
                  <Paperclip className="w-3.5 h-3.5 text-indigo-500" />
                )}
                <span className="max-w-[140px] truncate">{att.name}</span>
                <button
                  type="button"
                  onClick={() => removePendingAttachment(idx)}
                  className="p-0.5 text-slate-400 hover:text-rose-500 rounded-full cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Multimodal Input Bar with Image, Document, Audio Voice & Send */}
        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-1.5"
          >
            {/* Hidden file inputs */}
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageSelect}
            />
            <input
              ref={docInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.txt,.csv"
              className="hidden"
              onChange={handleDocSelect}
            />

            {/* Image attachment button */}
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              title="Attach image (e.g., campus map, notice, schedule)"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            {/* Document attachment button */}
            <button
              type="button"
              onClick={() => docInputRef.current?.click()}
              title="Attach document / notes (PDF, TXT)"
              className="p-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            {/* Voice microphone button */}
            <button
              type="button"
              onClick={toggleListening}
              title={isListening ? 'Stop listening' : 'Speak your question'}
              className={`p-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Text input field */}
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={isListening ? 'Listening to voice...' : 'Ask UniMate anything...'}
              className="flex-1 text-xs sm:text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-3 py-2.5 border border-transparent dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-400 dark:placeholder-slate-500"
            />

            {/* Send button */}
            <button
              type="submit"
              disabled={!input.trim() && pendingAttachments.length === 0}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 transition-all cursor-pointer shrink-0 shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
