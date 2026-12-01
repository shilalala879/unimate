import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AI_SUGGESTED_QUESTIONS } from '../data/mockData';
import { ChatMessage, ChatAttachment } from '../types';
import {
  Sparkles,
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
  X,
  ShieldCheck,
  Users,
  AlertCircle,
  ExternalLink,
  Info,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BackButton } from '../components/common/BackButton';

interface PendingAttachment extends ChatAttachment {
  data?: string; // base64
}

export const AiAssistantPage: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hello ${user.name.split(' ')[0]}! I'm Ask UniMate, your official college guide for JIS University (Agarpara, Kolkata).\n\nEvery answer is grounded in three distinct knowledge tiers:\n• 🟢 [Official]: Verified university records, UGC/AICTE approvals, NIRF Rank 97, and reported placements.\n• 🔵 [Student Experience]: Student community consensus from Reddit on coding culture, self-learning, and tier reality.\n• 🟠 [Needs Confirmation]: Uncatalogued campus room/floor locations & unverified community reports.\n\nAsk me anything below or pick a popular question!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pendingAttachments, setPendingAttachments] = useState<PendingAttachment[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Clean up speech synthesis & recognition on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  // Handle image upload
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

  // Handle document upload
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

  // Voice speech-to-text dictation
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

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      setIsListening(false);
    }
  };

  // Voice text-to-speech audio reader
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

  // Interactive message submit with typing animation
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

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(9000),
        body: JSON.stringify({
          message: q,
          history: messages.slice(-6),
          attachments: currentAttachments.map(a => ({
            mimeType: a.mimeType,
            data: a.data,
            name: a.name,
          })),
        }),
      });

      const data = await response.json();
      const fullReply = data.reply || 'Here is what I found for your college query.';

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

      setMessages(prev => [...prev, initialBotMsg]);
      setIsTyping(false);

      // Character typing animation
      let currentLength = 0;
      const step = Math.max(4, Math.floor(fullReply.length / 25));
      const interval = setInterval(() => {
        currentLength += step;
        if (currentLength >= fullReply.length) {
          currentLength = fullReply.length;
          clearInterval(interval);
          setMessages(prev =>
            prev.map(m => (m.id === botMsgId ? { ...m, text: fullReply, sources: data.sources } : m))
          );
        } else {
          const partialText = fullReply.slice(0, currentLength);
          setMessages(prev =>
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
        fallbackText = `🟠 [Needs Confirmation]\nI couldn't verify the current floor/room location from reliable public information. Please check the campus directory or ask the university reception.\n\nCampus Reception Desk: Ground Floor, Main Administrative Building, 81 Nilgunj Road, Agarpara, Kolkata-700109.\nWorking Hours: Monday to Saturday, 09:00 to 17:00.\nGeneral Helpline: +91 8697743361 / +91 8697743362.`;
        fallbackSources = [
          {
            title: 'Campus Navigation Grounding Rule',
            url: 'https://www.jisuniversity.ac.in/contact-us.php',
            sourceTier: 'unverified',
            retrievedDate: '03/11/2026',
          },
        ];
      } else if (qLower.includes('cse') || qLower.includes('good for cse')) {
        fallbackText = `Here is a transparent breakdown of B.Tech CSE at JIS University:\n\n1. 🟢 [Official] Institutional Approvals: State university established in 2015, UGC recognized, AICTE approved.\n2. 🟢 [Official] Placement Figures: Reported highest package ₹23.5 LPA, average ₹4.5 LPA, 152+ recruiters. Individual outcomes depend on student coding skills.\n3. 🔵 [Student Experience] Ground Reality: Accessible private option, not considered Tier-1. Coding culture is student-driven; students emphasize independent practice on LeetCode/GitHub and self-learning.\n4. 🔵 [Student Experience] BCA Advice: Modest campus offers for BCA; students are advised to target MCA (NIMCET) or off-campus tech roles.\n5. Summary: A viable option if committing to proactive self-study from Year 1.`;
        fallbackSources = [
          {
            title: 'B.Tech Computer Science & Engineering',
            url: 'https://www.jisuniversity.ac.in/faculty-engineering-technology.php',
            sourceTier: 'official',
            retrievedDate: '03/11/2026',
          },
          {
            title: 'Reddit (/r/kolkata, /r/Btechtards) Community Consensus',
            url: 'https://www.reddit.com/r/kolkata/',
            sourceTier: 'student_experience',
            retrievedDate: '03/11/2026',
          },
        ];
      } else if (qLower.includes('jisce') || qLower.includes('kalyani') || qLower.includes('same as')) {
        fallbackText = `🟢 [Official] Institutional Disambiguation:\nJIS University (Agarpara, Kolkata) is a private university established in 2015 conferring its own degrees. JIS College of Engineering (JISCE, Kalyani) is an autonomous college affiliated with MAKAUT established in 2000. They are separate legal entities with distinct examination systems and campuses.`;
        fallbackSources = [
          {
            title: 'About JIS Group',
            url: 'https://www.jisgroup.org/institutions.php',
            sourceTier: 'official',
            retrievedDate: '03/11/2026',
          },
        ];
      } else if (qLower.includes('fee') || qLower.includes('cost')) {
        fallbackText = `🟢 [Official] Examination Fees (COE Office):\n- Regular End Semester Exam: 1500\n- Backlog Exam: 1300\n- Summer Term Exam: 2500\n- Answer Script Review: 500 per course\n- Duplicate Grade Card: 500 each\n- Transcript: 400 each\nSubmit Form COE-C03/C05 at least 7 days ahead.`;
        fallbackSources = [
          {
            title: "Services & Students' Application Forms",
            url: 'https://www.jisuniversity.ac.in/services-students-application-forms.php',
            sourceTier: 'official',
            retrievedDate: '03/11/2026',
          },
        ];
      }

      setMessages(prev => [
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
    setMessages([
      {
        id: 'reset',
        sender: 'bot',
        text: 'Conversation refreshed! Ask me anything about your first year in college.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 pb-16">
      {/* Top Universal Back Navigation */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Ask UniMate" />

      {/* Header */}
      <div className="flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#6C4AD4] via-[#7655D9] to-[#8C6CE8] dark:from-[#291E52] dark:via-[#201842] dark:to-[#322464] border border-[#B9A5F5]/40 dark:border-[#493885] text-white shadow-lg shadow-[#7655D9]/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-60 h-60 bg-white/15 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-5 h-5 text-[#EAE4FF]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold">Ask UniMate</h1>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-100 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-400/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Online · Gemini 3.5 Flash</span>
              </span>
            </div>
            <p className="text-xs text-[#EAE4FF]/90">
              Interactive college companion trained on website guidelines, academics, maps & clubs
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors cursor-pointer relative z-10 border border-white/15"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset Chat</span>
        </button>
      </div>

      {/* 3-Tier Knowledge Segregation Banner */}
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 text-xs shadow-2xs space-y-1.5">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <Info className="w-4 h-4 text-indigo-500" />
          <span>Knowledge Grounding & Source Transparency Architecture</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px]">
          <div className="flex items-start gap-1.5 p-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/40 text-emerald-900 dark:text-emerald-200">
            <span className="text-emerald-600 font-bold">🟢</span>
            <div>
              <span className="font-bold">Official Verified</span>
              <p className="text-[10px] opacity-80">UGC/AICTE, NIRF 97, COE fee schedules & portal links.</p>
            </div>
          </div>
          <div className="flex items-start gap-1.5 p-2 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/40 text-blue-900 dark:text-blue-200">
            <span className="text-blue-600 font-bold">🔵</span>
            <div>
              <span className="font-bold">Student Experience</span>
              <p className="text-[10px] opacity-80">Reddit consensus on coding culture, self-learning & tier reality.</p>
            </div>
          </div>
          <div className="flex items-start gap-1.5 p-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/40 text-amber-900 dark:text-amber-200">
            <span className="text-amber-600 font-bold">🟠</span>
            <div>
              <span className="font-bold">Needs Confirmation</span>
              <p className="text-[10px] opacity-80">Room/floor queries (zero-guessing) & unverified forum reports.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested Questions Grid */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Popular Fresher Questions:</p>
        <div className="flex flex-wrap gap-2">
          {AI_SUGGESTED_QUESTIONS.map((question, i) => (
            <button
              key={i}
              onClick={() => handleSend(question)}
              className="text-xs px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-700 dark:text-slate-300 hover:text-indigo-700 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-600 transition-all cursor-pointer text-left"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white/80 dark:bg-[#202044]/80 backdrop-blur-xl rounded-3xl border border-[#DCD1FA] dark:border-[#3A2E66] shadow-sm overflow-hidden flex flex-col h-[560px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F3EEFF]/60 dark:bg-[#131026]/65">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              {/* Message Box: High-contrast, clean typography, distinct background color */}
              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 leading-relaxed transition-colors relative group ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-xs shadow-xs font-sans text-xs sm:text-sm font-medium'
                    : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700/80 rounded-bl-xs shadow-xs font-sans font-medium text-[13px] sm:text-sm'
                }`}
              >
                {/* Render attachments */}
                {msg.attachments && msg.attachments.length > 0 && (
                  <div className="mb-2 space-y-1.5">
                    {msg.attachments.map((att, aIdx) => (
                      <div key={aIdx} className="overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
                        {att.type === 'image' && att.dataUrl && (
                          <img
                            src={att.dataUrl}
                            alt={att.name}
                            className="max-h-56 w-full object-cover rounded-lg"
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

                {/* Message text */}
                <div className={`whitespace-pre-wrap font-sans leading-relaxed ${msg.sender === 'user' ? 'text-white' : 'text-[#202044] dark:text-slate-100'}`}>{msg.text}</div>

                {/* Sources & Evidence Citations */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-700/80 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase text-slate-500 dark:text-slate-400">
                      <Info className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Retrieved Citations & Source Evidence</span>
                    </div>
                    <div className="space-y-1.5">
                      {msg.sources.map((src, sIdx) => {
                        const isOfficial = src.sourceTier === 'official';
                        const isStudentExp = src.sourceTier === 'student_experience';
                        return (
                          <div
                            key={sIdx}
                            className={`p-2.5 rounded-xl border text-xs transition-colors ${
                              isOfficial
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-100'
                                : isStudentExp
                                ? 'bg-blue-50/70 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800/60 text-blue-950 dark:text-blue-100'
                                : 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 text-amber-950 dark:text-amber-100'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span
                                className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                  isOfficial
                                    ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300'
                                    : isStudentExp
                                    ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300'
                                    : 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300'
                                }`}
                              >
                                {isOfficial ? (
                                  <>
                                    <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                    <span>🟢 Official Verified</span>
                                  </>
                                ) : isStudentExp ? (
                                  <>
                                    <Users className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                                    <span>🔵 Student Experience</span>
                                  </>
                                ) : (
                                  <>
                                    <AlertCircle className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                                    <span>🟠 Needs Confirmation</span>
                                  </>
                                )}
                              </span>
                              {src.retrievedDate && (
                                <span className="text-[10px] text-slate-400 font-mono">
                                  Checked: {src.retrievedDate}
                                </span>
                              )}
                            </div>

                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                              {src.title}
                            </div>

                            {src.sectionHeading && (
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {src.sectionHeading}
                              </div>
                            )}

                            {src.url && src.url.startsWith('http') && (
                              <a
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                <span>Open Source Link</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Action button & Audio TTS playback */}
                <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs gap-2">
                  {msg.actionText && msg.actionLink ? (
                    <button
                      onClick={() => navigate(msg.actionLink!)}
                      className="flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                    >
                      {msg.actionIcon === 'map' && <MapPin className="w-4 h-4" />}
                      {msg.actionIcon === 'academic' && <BookOpen className="w-4 h-4" />}
                      <span>{msg.actionText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <span className="text-[11px] text-slate-400 font-mono">
                      {msg.timestamp || 'Just now'}
                    </span>
                  )}

                  {msg.sender === 'bot' && msg.text && (
                    <button
                      onClick={() => toggleSpeech(msg.id, msg.text)}
                      title={speakingMessageId === msg.id ? 'Stop audio playback' : 'Read answer aloud'}
                      aria-label="Audio playback"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer ml-auto"
                    >
                      {speakingMessageId === msg.id ? (
                        <VolumeX className="w-4 h-4 text-rose-500 animate-pulse" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Typing state */}
          {isTyping && (
            <div className="flex items-center gap-2 p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-xs border border-slate-200 dark:border-slate-700 w-fit shadow-xs">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 font-sans whitespace-nowrap">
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

        {/* Pending Attachment Preview Bar */}
        {pendingAttachments.length > 0 && (
          <div className="px-4 py-2 bg-indigo-50 dark:bg-indigo-950/40 border-t border-indigo-100 dark:border-indigo-900/50 flex flex-wrap gap-2">
            {pendingAttachments.map((att, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 text-xs font-medium text-slate-800 dark:text-slate-200 shadow-2xs"
              >
                {att.type === 'image' ? (
                  <ImageIcon className="w-4 h-4 text-indigo-500" />
                ) : (
                  <Paperclip className="w-4 h-4 text-indigo-500" />
                )}
                <span className="max-w-[180px] truncate">{att.name}</span>
                <button
                  type="button"
                  onClick={() => removePendingAttachment(idx)}
                  className="p-0.5 text-slate-400 hover:text-rose-500 rounded-full cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Multimodal Input Toolbar */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            {/* Hidden inputs */}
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

            {/* Image attachment */}
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              title="Attach image (e.g., campus map, notice, schedule)"
              className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <ImageIcon className="w-5 h-5" />
            </button>

            {/* Document attachment */}
            <button
              type="button"
              onClick={() => docInputRef.current?.click()}
              title="Attach document / notes (PDF, TXT)"
              className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer shrink-0"
            >
              <Paperclip className="w-5 h-5" />
            </button>

            {/* Voice input */}
            <button
              type="button"
              onClick={toggleListening}
              title={isListening ? 'Stop listening' : 'Speak your question'}
              className={`p-2.5 rounded-xl transition-all cursor-pointer shrink-0 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Input field */}
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={isListening ? 'Listening to voice...' : 'Ask UniMate anything about your college...'}
              className="flex-1 text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 border border-transparent dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-400 dark:placeholder-slate-500"
            />

            {/* Send button */}
            <button
              type="submit"
              disabled={!input.trim() && pendingAttachments.length === 0}
              className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 transition-all cursor-pointer shrink-0 shadow-sm"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
