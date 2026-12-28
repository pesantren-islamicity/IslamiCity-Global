import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageSquareText,
  X,
  Send,
  StopCircle,
  Maximize2,
  Minimize2,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Trash2,
  Download,
  RotateCcw,
  ArrowRight,
  Compass,
  Coins,
  Briefcase,
  Leaf,
  GraduationCap,
  ShieldAlert,
  MapPin,
  HeartHandshake,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { jsPDF } from "jspdf";
import { ActiveTab } from "../types";
import { useTheme } from "../context/ThemeContext";
import { useEmpowerment } from "../context/EmpowermentContext";

export type AssistantMode = "semua" | "phk" | "fiqih" | "hijau" | "rtrw";

interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode: AssistantMode;
  createdAt: string;
  isError?: boolean;
}

export interface AssistantLiveStats {
  qardhCount: number;
  qardhDisbursed: number;
  projectsCount: number;
  fundedCount: number;
  jobsCount: number;
  barterCount: number;
}

interface VirtualAssistantBerdayaProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenApplyModal: () => void;
  onOpenHotlineModal: () => void;
  liveStats: AssistantLiveStats;
  queuedPrompt?: { text: string; mode?: AssistantMode } | null;
  onClearQueuedPrompt?: () => void;
}

interface SuggestedRouteAction {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  onExecute: () => void;
}

const STORAGE_KEY = "islamicity_berdaya_assistant_history_v1";

const MODE_OPTIONS: {
  id: AssistantMode;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "semua",
    label: "Terpadu",
    shortLabel: "Terpadu",
    subtitle: "Solusi menyeluruh PHK, syariah, hijau, dan RT/RW",
    icon: Compass,
  },
  {
    id: "phk",
    label: "Bangkit PHK",
    shortLabel: "PHK",
    subtitle: "Kelola pesangon 40/30/20/10 dan pivot karir",
    icon: Briefcase,
  },
  {
    id: "fiqih",
    label: "Fiqih & Qardh",
    shortLabel: "Fiqih",
    subtitle: "Qardhul Hasan 0%, zakat, dan bebas riba",
    icon: Coins,
  },
  {
    id: "hijau",
    label: "Usaha Hijau",
    shortLabel: "Hijau",
    subtitle: "Ekonomi sirkular, maggot BSF, solar, SDGs",
    icon: Leaf,
  },
  {
    id: "rtrw",
    label: "RT/RW Berdaya",
    shortLabel: "RT/RW",
    subtitle: "Posko masjid, Baitul Maal RT, dan skor IBT",
    icon: MapPin,
  },
];

const QUICK_PROMPTS: Record<AssistantMode, string[]> = {
  semua: [
    "Hitung pembagian pesangon Rp 30 juta dengan rumus syariah 40/30/20/10",
    "Saya baru kena PHK dan terjerat pinjol, langkah darurat apa yang halal?",
    "Rekomendasi usaha hijau modal di bawah Rp 10 juta untuk pemula",
    "Cara mendirikan Posko RT/RW Berdaya di masjid lingkungan saya",
  ],
  phk: [
    "Susun roadmap 30 hari bangkit pasca-PHK untuk kepala keluarga",
    "Pesangon saya Rp 25 juta dengan pengeluaran Rp 4 juta/bulan, berapa lama dana darurat cukup?",
    "Bagaimana cara menawarkan jasa lewat Barter Keahlian tanpa modal uang?",
  ],
  fiqih: [
    "Apakah korban PHK berhak menerima zakat produktif untuk modal usaha?",
    "Bagaimana akad Qardhul Hasan 0% bunga dibandingkan pinjaman berbunga?",
    "Kapan uang pesangon wajib dikeluarkan zakat 2,5%?",
  ],
  hijau: [
    "Bandingkan usaha Maggot BSF vs hidroponik sayur untuk lahan sempit",
    "Contoh usaha hijau rumah tangga yang selaras dengan SDGs PBB",
    "Bagaimana skema bagi hasil Mudharabah untuk koperasi hijau warga?",
  ],
  rtrw: [
    "Langkah awal membentuk Baitul Maal tingkat RT di masjid sekitar rumah",
    "Apa saja 5 pilar Indeks Baldatun Thoyyibatun (IBT) untuk warga?",
    "Ide program lumbung pangan dan bank sampah berkah untuk 40 KK",
  ],
};

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-emerald-500/15 font-mono text-[11px]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function SafeMarkdown({
  content,
  isDark,
}: {
  content: string;
  isDark: boolean;
}) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let listBuffer: { type: "ul" | "ol"; items: string[] } | null = null;

  const flushList = (keyPrefix: string) => {
    if (!listBuffer) return;
    if (listBuffer.type === "ul") {
      elements.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-5 space-y-1 my-1.5">
          {listBuffer.items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ul>
      );
    } else {
      elements.push(
        <ol
          key={`${keyPrefix}-ol`}
          className="list-decimal pl-5 space-y-1 my-1.5"
        >
          {listBuffer.items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {renderInlineFormatting(item)}
            </li>
          ))}
        </ol>
      );
    }
    listBuffer = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)/);
    if (headingMatch) {
      flushList(`h-${idx}`);
      elements.push(
        <h4
          key={`h-${idx}`}
          className={`font-semibold text-[13px] mt-2.5 mb-1 ${
            isDark ? "text-amber-300" : "text-emerald-900"
          }`}
        >
          {renderInlineFormatting(headingMatch[2])}
        </h4>
      );
      return;
    }

    if (line.startsWith(">")) {
      flushList(`q-${idx}`);
      const quoteText = line.replace(/^>\s*/, "");
      elements.push(
        <blockquote
          key={`q-${idx}`}
          className={`my-2 px-3 py-2 rounded-xl border text-[12px] italic leading-relaxed ${
            isDark
              ? "bg-amber-500/10 border-amber-400/30 text-amber-100"
              : "bg-emerald-50 border-emerald-200 text-emerald-950"
          }`}
        >
          {renderInlineFormatting(quoteText)}
        </blockquote>
      );
      return;
    }

    const ulMatch = line.match(/^[-*•]\s+(.+)/);
    if (ulMatch) {
      if (!listBuffer || listBuffer.type !== "ul") {
        flushList(`ul-switch-${idx}`);
        listBuffer = { type: "ul", items: [] };
      }
      listBuffer.items.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.+)/);
    if (olMatch) {
      if (!listBuffer || listBuffer.type !== "ol") {
        flushList(`ol-switch-${idx}`);
        listBuffer = { type: "ol", items: [] };
      }
      listBuffer.items.push(olMatch[1]);
      return;
    }

    flushList(`p-${idx}`);
    elements.push(
      <p key={`p-${idx}`} className="my-1 leading-relaxed">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList("end");
  return <div className="space-y-0.5 text-[13px]">{elements}</div>;
}

function formatClockTime(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function createWelcomeMessage(userName: string): AssistantMessage {
  const firstName = userName ? userName.split(" ")[0] : "Sahabat";
  return {
    id: "welcome-berdaya",
    role: "assistant",
    mode: "semua",
    createdAt: formatClockTime(),
    content: `Assalamu'alaikum warahmatullahi wabarakatuh, **${firstName}**.\n\nSaya **Berdaya AI**, asisten virtual cerdas dari **IslamiCity Global**. Saya siap mendampingi Anda dengan langkah praktis untuk:\n- Strategi bangkit pasca-PHK dan pembagian pesangon **40/30/20/10**\n- Konsultasi awal **Qardhul Hasan (0% bunga)**, zakat, dan solusi bebas riba\n- Ide usaha **ekonomi syariah hijau** yang ramah lingkungan & sirkular\n- Pendirian **Posko RT/RW Berdaya** & panduan Indeks Baldatun Thoyyibatun\n\nSilakan pilih fokus konsultasi di atas atau tulis pertanyaan Anda sekarang.`,
  };
}

export const VirtualAssistantBerdaya: React.FC<VirtualAssistantBerdayaProps> = ({
  isOpen,
  onOpenChange,
  activeTab,
  setActiveTab,
  onOpenApplyModal,
  onOpenHotlineModal,
  liveStats,
  queuedPrompt,
  onClearQueuedPrompt,
}) => {
  const { isHaramNight } = useTheme();
  const { userProfile, currentTier } = useEmpowerment();

  const [mode, setMode] = useState<AssistantMode>("semua");
  const [isExpanded, setIsExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showStarters, setShowStarters] = useState(false);

  const [messages, setMessages] = useState<AssistantMessage[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch {
        // Ignore corrupted local storage
      }
    }
    return [createWelcomeMessage(userProfile.name)];
  });

  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<any>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const hasSpeechRecognition = useMemo(() => {
    if (typeof window === "undefined") return false;
    return Boolean(
      (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition
    );
  }, []);

  const hasSpeechSynthesis = useMemo(() => {
    if (typeof window === "undefined") return false;
    return "speechSynthesis" in window;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      // Ignore storage quota error
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [isOpen, messages.length, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
    };
  }, []);

  const sendMessage = useCallback(
    async (rawText: string, overrideMode?: AssistantMode) => {
      const text = rawText.trim();
      if (!text || isStreaming) return;

      const activeMode = overrideMode || mode;
      if (overrideMode) setMode(overrideMode);

      const userMsg: AssistantMessage = {
        id: `usr-${Date.now()}`,
        role: "user",
        content: text,
        mode: activeMode,
        createdAt: formatClockTime(),
      };

      const assistantMsgId = `ai-${Date.now() + 1}`;
      const placeholderMsg: AssistantMessage = {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        mode: activeMode,
        createdAt: formatClockTime(),
      };

      const historyPayload = messages
        .filter((m) => !m.isError && m.id !== "welcome-berdaya")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userMsg, placeholderMsg]);
      setInput("");
      setShowStarters(false);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch("/api/gemini/berdaya-assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            message: text,
            history: historyPayload,
            mode: activeMode,
            appContext: {
              userName: userProfile.name,
              userRole: userProfile.role,
              userCity: userProfile.city,
              tierName: currentTier.name,
              totalPoints: userProfile.totalPoints,
              activeTab,
              ...liveStats,
            },
          }),
        });

        const contentType = res.headers.get("content-type") || "";
        if (!res.ok || !contentType.includes("text/event-stream")) {
          const errData = await res.json().catch(() => null);
          throw new Error(
            errData?.error ||
              "Layanan asisten AI sedang mengalami gangguan. Silakan coba beberapa saat lagi."
          );
        }

        if (!res.body) {
          throw new Error("Koneksi streaming tidak tersedia pada peramban ini.");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() || "";

          for (const rawEvent of events) {
            const line = rawEvent
              .split("\n")
              .find((l) => l.startsWith("data:"));
            if (!line) continue;
            const jsonText = line.slice(5).trim();
            if (!jsonText) continue;

            const payload = JSON.parse(jsonText);
            if (payload.type === "delta" && payload.text) {
              accumulated += payload.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, content: accumulated } : m
                )
              );
            } else if (payload.type === "error") {
              throw new Error(payload.error || "Terjadi kendala saat menjawab.");
            }
          }
        }

        if (!accumulated.trim()) {
          throw new Error(
            "Asisten tidak menerima teks jawaban. Silakan kirim ulang pertanyaan Anda."
          );
        }
      } catch (err: any) {
        if (err?.name === "AbortError") {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId && !m.content.trim()
                ? { ...m, content: "Respons dihentikan." }
                : m
            )
          );
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    isError: true,
                    content:
                      err?.message ||
                      "Gagal terhubung ke Berdaya AI. Silakan coba kembali.",
                  }
                : m
            )
          );
        }
      } finally {
        abortRef.current = null;
        setIsStreaming(false);
      }
    },
    [
      isStreaming,
      mode,
      messages,
      userProfile.name,
      userProfile.role,
      userProfile.city,
      userProfile.totalPoints,
      currentTier.name,
      activeTab,
      liveStats,
    ]
  );

  // Trigger queued prompt passed from Dashboard / other views
  useEffect(() => {
    if (isOpen && queuedPrompt?.text && !isStreaming) {
      const nextText = queuedPrompt.text;
      const nextMode = queuedPrompt.mode;
      onClearQueuedPrompt?.();
      void sendMessage(nextText, nextMode);
    }
  }, [isOpen, queuedPrompt, isStreaming, onClearQueuedPrompt, sendMessage]);

  const handleStopStreaming = () => {
    abortRef.current?.abort();
  };

  const handleToggleVoice = () => {
    if (!hasSpeechRecognition) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionCtor =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "id-ID";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((r: any) => r[0]?.transcript || "")
        .join("");
      setInput(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSpeak = (msg: AssistantMessage) => {
    if (!hasSpeechSynthesis) return;
    if (speakingId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const plain = msg.content.replace(/[*_`#>]/g, "").trim();
    const utterance = new SpeechSynthesisUtterance(plain);
    utterance.lang = "id-ID";
    utterance.rate = 1.02;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = (msg: AssistantMessage) => {
    navigator.clipboard.writeText(msg.content);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleResetChat = () => {
    abortRef.current?.abort();
    if (hasSpeechSynthesis) window.speechSynthesis.cancel();
    setSpeakingId(null);
    setMessages([createWelcomeMessage(userProfile.name)]);
    setShowStarters(false);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 16;
    const maxLineWidth = pageWidth - margin * 2;
    let y = 18;

    doc.setFillColor(6, 78, 59);
    doc.rect(0, 0, pageWidth, 26, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Ringkasan Konsultasi Berdaya AI - IslamiCity Global", margin, 12);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(
      `Pengguna: ${userProfile.name} · ${userProfile.city} · ${new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}`,
      margin,
      19
    );

    y = 35;
    doc.setTextColor(30, 41, 59);

    messages.forEach((msg) => {
      const label = msg.role === "user" ? `Anda (${msg.createdAt})` : `Berdaya AI (${msg.createdAt})`;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      if (y > 272) {
        doc.addPage();
        y = 18;
      }
      doc.setTextColor(msg.role === "user" ? 15 : 6, msg.role === "user" ? 23 : 95, msg.role === "user" ? 42 : 70);
      doc.text(label, margin, y);
      y += 5;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const clean = msg.content.replace(/\*\*/g, "").replace(/`/g, "");
      const lines = doc.splitTextToSize(clean, maxLineWidth);
      for (const line of lines) {
        if (y > 278) {
          doc.addPage();
          y = 18;
        }
        doc.text(line, margin, y);
        y += 4.6;
      }
      y += 5;
    });

    doc.save(
      `Konsultasi-Berdaya-AI-${new Date().toISOString().slice(0, 10)}.pdf`
    );
  };

  const getSuggestedActions = (content: string): SuggestedRouteAction[] => {
    const lower = content.toLowerCase();
    const actions: SuggestedRouteAction[] = [];

    if (/qardh|pinjaman kebajikan|0% bunga|modal usaha/.test(lower)) {
      actions.push({
        id: "apply-qardh",
        label: "Ajukan Qardhul Hasan",
        icon: HeartHandshake,
        onExecute: () => {
          onOpenApplyModal();
          if (!isExpanded) onOpenChange(false);
        },
      });
    }
    if (/pinjol|riba|darurat|krisis|terjerat/.test(lower)) {
      actions.push({
        id: "hotline",
        label: "Hotline Krisis PHK 24/7",
        icon: ShieldAlert,
        onExecute: () => {
          onOpenHotlineModal();
          if (!isExpanded) onOpenChange(false);
        },
      });
    }
    if (/pesangon|pivot|roadmap 30 hari|karir/.test(lower)) {
      actions.push({
        id: "go-ai-pivot",
        label: "Buka AI Karir & Usaha",
        icon: Briefcase,
        onExecute: () => {
          setActiveTab("ai-pivot");
          onOpenChange(false);
        },
      });
    }
    if (/maggot|hidroponik|koperasi hijau|sirkular|green coop|panel surya/.test(lower)) {
      actions.push({
        id: "go-green",
        label: "Koperasi Hijau",
        icon: Leaf,
        onExecute: () => {
          setActiveTab("green-coop");
          onOpenChange(false);
        },
      });
    }
    if (/posko|rt\/rw|baitul maal|ibt|baldatun/.test(lower)) {
      actions.push({
        id: "go-posko",
        label: "Peta Posko RT/RW",
        icon: MapPin,
        onExecute: () => {
          setActiveTab("dashboard");
          onOpenChange(false);
          setTimeout(() => {
            document
              .getElementById("posko-rtrw-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 150);
        },
      });
    }
    if (/academy|akademi|kaderisasi/.test(lower)) {
      actions.push({
        id: "go-academy",
        label: "Islamicity Academy",
        icon: GraduationCap,
        onExecute: () => {
          setActiveTab("academy");
          onOpenChange(false);
        },
      });
    }
    if (/barter|lowongan|bursa kerja/.test(lower)) {
      actions.push({
        id: "go-jobs",
        label: "Bursa Halal & Barter",
        icon: Briefcase,
        onExecute: () => {
          setActiveTab("muamalah-jobs");
          onOpenChange(false);
        },
      });
    }
    if (/zakat|infaq|sedekah subuh|qris/.test(lower)) {
      actions.push({
        id: "go-qris",
        label: "QRIS Zakat & Infaq",
        icon: Coins,
        onExecute: () => {
          setActiveTab("dashboard");
          onOpenChange(false);
          setTimeout(() => {
            document
              .getElementById("qris-zakat-infaq-section")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 150);
        },
      });
    }

    return actions.slice(0, 3);
  };

  const handleRetryLast = () => {
    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser) return;
    setMessages((prev) => prev.filter((m) => !m.isError));
    void sendMessage(lastUser.content, lastUser.mode);
  };

  const currentModeInfo = MODE_OPTIONS.find((m) => m.id === mode) || MODE_OPTIONS[0];
  const isOnlyWelcome = messages.length === 1 && messages[0].id === "welcome-berdaya";

  return (
    <>
      {/* Floating Launcher Dock (Bottom-Left so it never collides with NotifikasiKeberkahan on Bottom-Right) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => onOpenChange(true)}
            aria-label="Buka Asisten Virtual Berdaya AI"
            className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-2xl border shadow-xl cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 ${
              isHaramNight
                ? "bg-[#0b1120] border-amber-400/55 text-amber-100 shadow-black/60"
                : "bg-emerald-950 border-emerald-500/60 text-white shadow-emerald-950/30"
            }`}
          >
            <span
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                isHaramNight
                  ? "bg-amber-400 text-slate-950"
                  : "bg-gradient-to-tr from-emerald-400 to-amber-300 text-emerald-950"
              }`}
            >
              <MessageSquareText className="w-4 h-4" />
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="text-xs font-bold tracking-tight">
                Berdaya AI
              </span>
              <span
                className={`text-[10px] font-medium ${
                  isHaramNight ? "text-amber-300/85" : "text-emerald-200/90"
                }`}
              >
                Asisten Syariah & PHK
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expandable Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <div
            className={
              isExpanded
                ? "fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
                : "fixed bottom-4 left-4 right-4 sm:right-auto z-50 flex items-end"
            }
          >
            <motion.aside
              role="dialog"
              aria-label="Asisten Virtual Cerdas Berdaya IslamiCity Global"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col rounded-3xl border shadow-2xl overflow-hidden ${
                isExpanded
                  ? "w-full max-w-4xl h-[86vh]"
                  : "w-full sm:w-[430px] h-[630px] max-h-[82vh]"
              } ${
                isHaramNight
                  ? "bg-[#0a101d] border-amber-500/35 text-slate-100"
                  : "bg-white border-emerald-200 text-slate-900"
              }`}
            >
              {/* Header */}
              <div
                className={`px-4 py-3.5 border-b flex items-center justify-between gap-3 shrink-0 ${
                  isHaramNight
                    ? "bg-[#070b14] border-amber-500/25 text-white"
                    : "bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 border-emerald-800/80 text-white"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                      isHaramNight
                        ? "bg-amber-400/20 border border-amber-400/50 text-amber-300"
                        : "bg-emerald-500/20 border border-emerald-300/40 text-amber-300"
                    }`}
                  >
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif font-bold text-sm sm:text-base leading-tight truncate">
                      Berdaya AI · IslamiCity Global
                    </h2>
                    <p
                      className={`text-[11px] truncate ${
                        isHaramNight ? "text-amber-200/80" : "text-emerald-200/90"
                      }`}
                    >
                      {currentModeInfo.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleExportPDF}
                    title="Unduh Ringkasan Konsultasi (PDF)"
                    className="p-2 rounded-xl hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Mulai Percakapan Baru"
                    className="p-2 rounded-xl hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExpanded((v) => !v)}
                    title={isExpanded ? "Perkecil Panel" : "Perluas Tampilan"}
                    className="hidden sm:inline-flex p-2 rounded-xl hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                  >
                    {isExpanded ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    aria-label="Tutup Asisten"
                    className="p-2 rounded-xl hover:bg-white/10 text-emerald-100 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Specialist Mode Segmented Bar */}
              <div
                className={`px-3 py-2 border-b shrink-0 overflow-x-auto ${
                  isHaramNight
                    ? "bg-[#0d1424] border-slate-800"
                    : "bg-slate-50 border-slate-200/80"
                }`}
              >
                <div className="flex items-center gap-1 min-w-max">
                  {MODE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = mode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMode(opt.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? isHaramNight
                              ? "bg-amber-400 text-slate-950"
                              : "bg-emerald-800 text-white"
                            : isHaramNight
                            ? "text-slate-300 hover:bg-slate-800"
                            : "text-slate-600 hover:bg-slate-200/70"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{isExpanded ? opt.label : opt.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Feed */}
              <div
                className={`flex-1 overflow-y-auto px-4 py-4 space-y-4 ${
                  isHaramNight ? "bg-[#080d18]" : "bg-slate-50/40"
                }`}
              >
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  const suggested =
                    !isUser && !msg.isError && msg.content.length > 40 && msg.id !== "welcome-berdaya"
                      ? getSuggestedActions(msg.content)
                      : [];

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isUser ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 border ${
                          isUser
                            ? isHaramNight
                              ? "bg-amber-500/20 border-amber-400/40 text-amber-50"
                              : "bg-emerald-800 border-emerald-800 text-white"
                            : msg.isError
                            ? isHaramNight
                              ? "bg-rose-950/50 border-rose-700/60 text-rose-200"
                              : "bg-rose-50 border-rose-200 text-rose-900"
                            : isHaramNight
                            ? "bg-[#11192b] border-slate-700/80 text-slate-100"
                            : "bg-white border-slate-200 text-slate-800 shadow-2xs"
                        }`}
                      >
                        {isUser ? (
                          <p className="text-[13px] leading-relaxed whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        ) : msg.isError ? (
                          <div className="space-y-2 text-[13px]">
                            <div className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                              <span>{msg.content}</span>
                            </div>
                            <button
                              type="button"
                              onClick={handleRetryLast}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Coba Ulang</span>
                            </button>
                          </div>
                        ) : msg.content ? (
                          <SafeMarkdown
                            content={msg.content}
                            isDark={isHaramNight}
                          />
                        ) : (
                          <div className="py-1 text-xs text-slate-400">
                            Menyusun jawaban terbaik untuk Anda...
                          </div>
                        )}
                      </div>

                      {/* Metadata + Message Controls */}
                      <div
                        className={`mt-1 px-1 flex items-center gap-2 text-[10px] ${
                          isHaramNight ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        <span>
                          {isUser ? "Anda" : "Berdaya AI"} · {msg.createdAt}
                        </span>
                        {!isUser && !msg.isError && msg.content && (
                          <>
                            <span aria-hidden="true">·</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(msg)}
                              className="inline-flex items-center gap-1 hover:text-emerald-600 cursor-pointer"
                              title="Salin jawaban"
                            >
                              {copiedId === msg.id ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-500" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Salin</span>
                                </>
                              )}
                            </button>
                            {hasSpeechSynthesis && (
                              <button
                                type="button"
                                onClick={() => handleSpeak(msg)}
                                className="inline-flex items-center gap-1 hover:text-emerald-600 cursor-pointer"
                                title={
                                  speakingId === msg.id
                                    ? "Hentikan suara"
                                    : "Bacakan jawaban"
                                }
                              >
                                {speakingId === msg.id ? (
                                  <>
                                    <VolumeX className="w-3 h-3 text-amber-500" />
                                    <span>Berhenti</span>
                                  </>
                                ) : (
                                  <>
                                    <Volume2 className="w-3 h-3" />
                                    <span>Dengar</span>
                                  </>
                                )}
                              </button>
                            )}
                          </>
                        )}
                      </div>

                      {/* Context-Aware Navigation Action Buttons */}
                      {suggested.length > 0 && !isStreaming && (
                        <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                          {suggested.map((act) => {
                            const ActIcon = act.icon;
                            return (
                              <button
                                key={act.id}
                                type="button"
                                onClick={act.onExecute}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-semibold transition-colors cursor-pointer ${
                                  isHaramNight
                                    ? "bg-[#121c30] hover:bg-amber-400/20 border-amber-400/35 text-amber-200"
                                    : "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-900"
                                }`}
                              >
                                <ActIcon className="w-3 h-3" />
                                <span>{act.label}</span>
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Starter Prompts */}
                {(isOnlyWelcome || showStarters) && (
                  <div className="pt-2 space-y-2">
                    <div
                      className={`text-[11px] font-semibold ${
                        isHaramNight ? "text-amber-300/90" : "text-slate-500"
                      }`}
                    >
                      Pertanyaan cepat · Mode {currentModeInfo.label}
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {QUICK_PROMPTS[mode].map((promptText, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => void sendMessage(promptText)}
                          disabled={isStreaming}
                          className={`text-left px-3 py-2 rounded-xl border text-xs leading-snug transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isHaramNight
                              ? "bg-[#10182a] hover:bg-[#17233b] border-slate-700/80 text-slate-200"
                              : "bg-white hover:bg-emerald-50 border-slate-200 hover:border-emerald-300 text-slate-700"
                          }`}
                        >
                          <span>{promptText}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>

              {/* Composer */}
              <div
                className={`p-3 border-t shrink-0 space-y-2 ${
                  isHaramNight
                    ? "bg-[#0a101d] border-slate-800"
                    : "bg-white border-slate-200"
                }`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void sendMessage(input);
                  }}
                  className="flex items-end gap-2"
                >
                  <textarea
                    ref={inputRef}
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void sendMessage(input);
                      }
                    }}
                    placeholder={
                      isListening
                        ? "Mendengarkan suara Anda..."
                        : `Tanya seputar ${currentModeInfo.label.toLowerCase()}...`
                    }
                    className={`flex-1 resize-none max-h-24 rounded-2xl border px-3.5 py-2.5 text-[13px] focus:outline-none ${
                      isHaramNight
                        ? "bg-[#0f172a] border-amber-500/30 text-white placeholder-slate-400 focus:border-amber-400"
                        : "bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-emerald-600"
                    }`}
                  />

                  {hasSpeechRecognition && (
                    <button
                      type="button"
                      onClick={handleToggleVoice}
                      title={
                        isListening
                          ? "Hentikan rekaman suara"
                          : "Bicara dengan suara (Bahasa Indonesia)"
                      }
                      className={`p-2.5 rounded-2xl border transition-colors cursor-pointer shrink-0 ${
                        isListening
                          ? "bg-rose-600 border-rose-600 text-white"
                          : isHaramNight
                          ? "bg-[#111a2e] border-slate-700 text-amber-300 hover:bg-slate-800"
                          : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {isListening ? (
                        <MicOff className="w-4 h-4" />
                      ) : (
                        <Mic className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  {isStreaming ? (
                    <button
                      type="button"
                      onClick={handleStopStreaming}
                      title="Hentikan jawaban"
                      className="p-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer shrink-0"
                    >
                      <StopCircle className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      title="Kirim pertanyaan"
                      className={`p-2.5 rounded-2xl transition-colors shrink-0 ${
                        input.trim()
                          ? isHaramNight
                            ? "bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer"
                            : "bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer"
                          : "bg-slate-200 text-slate-400 cursor-not-allowed"
                      }`}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                </form>

                <div
                  className={`flex items-center justify-between text-[11px] px-1 ${
                    isHaramNight ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setShowStarters((v) => !v)}
                    className={`font-semibold cursor-pointer hover:underline ${
                      isHaramNight ? "text-amber-300" : "text-emerald-700"
                    }`}
                  >
                    {showStarters ? "Sembunyikan ide pertanyaan" : "Ide pertanyaan cepat"}
                  </button>
                  <span className="truncate max-w-[60%]">
                    Panduan edukatif · Enter untuk kirim
                  </span>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
