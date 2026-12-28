import React, { useMemo, useState } from "react";
import {
  Search,
  ChevronDown,
  ArrowRight,
  HelpCircle,
  MessageSquareText,
  Coins,
  Briefcase,
  Scale,
} from "lucide-react";
import { ActiveTab } from "../types";
import { AssistantMode } from "./VirtualAssistantBerdaya";
import { useTheme } from "../context/ThemeContext";

export type HotlineFAQCategory =
  | "semua"
  | "pesangon"
  | "syariah"
  | "qardhul-hasan";

interface FAQItem {
  id: string;
  category: Exclude<HotlineFAQCategory, "semua">;
  categoryLabel: string;
  question: string;
  answer: string;
  steps?: string[];
  action?: {
    label: string;
    type: "apply" | "assistant" | "tab" | "callback";
    tab?: ActiveTab;
    prompt?: string;
    mode?: AssistantMode;
  };
}

const HOTLINE_FAQ_ITEMS: FAQItem[] = [
  // PESANGON
  {
    id: "psg-1",
    category: "pesangon",
    categoryLabel: "Pesangon",
    question: "Bagaimana cara mengelola uang pesangon agar cukup dan berkah?",
    answer:
      "Gunakan formula alokasi syariah 40/30/20/10 agar kebutuhan keluarga tetap aman sambil menyiapkan sumber nafkah baru tanpa berutang riba.",
    steps: [
      "40% Dana Darurat keluarga di rekening syariah terpisah (target 4–6 bulan biaya pokok).",
      "30% Modal usaha riil skala mikro atau penyertaan Koperasi Hijau.",
      "20% Peningkatan keahlian, sertifikasi halal/vokasi, atau alat kerja baru.",
      "10% Zakat, infaq, dan sedekah subuh sebagai pembuka keberkahan rezeki.",
    ],
    action: {
      label: "Simulasikan di AI Karir",
      type: "tab",
      tab: "ai-pivot",
    },
  },
  {
    id: "psg-2",
    category: "pesangon",
    categoryLabel: "Pesangon",
    question: "Apa yang harus dilakukan jika pesangon belum dibayar atau macet?",
    answer:
      "Catat seluruh bukti hubungan kerja (SK PHK, slip gaji, kontrak, dan riwayat komunikasi), lalu lakukan musyawarah bipartit secara tertulis bersama HRD atau serikat pekerja.",
    steps: [
      "Kirim surat permohonan klarifikasi dan jadwal pembayaran resmi.",
      "Ajukan mediasi ke Disnaker setempat bila bipartit belum mencapai kesepakatan.",
      "Minta pendampingan darurat sembako dan advokasi awal melalui Tim Siaga IslamiCity.",
    ],
    action: {
      label: "Minta Pendampingan Tim Siaga",
      type: "callback",
    },
  },
  {
    id: "psg-3",
    category: "pesangon",
    categoryLabel: "Pesangon",
    question: "Apakah uang pesangon wajib dikeluarkan zakat 2,5%?",
    answer:
      "Jika sisa uang pesangon setelah dikurangi utang jatuh tempo dan kebutuhan pokok darurat mencapai nisab (setara 85 gram emas untuk zakat maal atau 524 kg beras untuk analogi penghasilan), maka zakat 2,5% ditunaikan untuk menyucikan harta.",
    action: {
      label: "Tanya Rincian ke Berdaya AI",
      type: "assistant",
      mode: "fiqih",
      prompt:
        "Kapan uang pesangon wajib dikeluarkan zakat 2,5% dan bagaimana cara menghitung sisanya setelah dikurangi kebutuhan pokok?",
    },
  },

  // KONSULTASI SYARIAH
  {
    id: "syr-1",
    category: "syariah",
    categoryLabel: "Konsultasi Syariah",
    question: "Bagaimana langkah halal keluar dari jeratan pinjol atau utang berbunga?",
    answer:
      "Hentikan pola gali lubang tutup lubang dengan pinjaman berbunga baru. Islam menegaskan keharaman riba dan menganjurkan penyelesaian pokok utang secara adil disertai taubat dan ta'awun.",
    steps: [
      "Hitung total pokok utang murni yang benar-benar diterima.",
      "Ajukan permohonan restrukturisasi atau penghapusan denda/bunga kepada pemberi pinjaman.",
      "Prioritaskan bantuan dana talangan Qardhul Hasan 0% bunga untuk kebutuhan mendesak keluarga.",
    ],
    action: {
      label: "Konsultasi Solusi Bebas Riba",
      type: "assistant",
      mode: "fiqih",
      prompt:
        "Saya sedang terjerat cicilan pinjol pasca-PHK. Tolong susun langkah darurat yang sesuai syariah dan aman secara finansial.",
    },
  },
  {
    id: "syr-2",
    category: "syariah",
    categoryLabel: "Konsultasi Syariah",
    question: "Apakah korban PHK berhak menerima zakat produktif untuk modal usaha?",
    answer:
      "Ya, korban PHK yang kehilangan sumber penghasilan utama dan tidak memiliki tabungan cukup untuk memenuhi kebutuhan pokok keluarga termasuk golongan mustahiq (fakir, miskin, atau gharimin) sehingga berhak menerima zakat konsumtif maupun zakat produktif.",
    action: {
      label: "Buka Permodalan Syariah",
      type: "tab",
      tab: "syariah-finance",
    },
  },
  {
    id: "syr-3",
    category: "syariah",
    categoryLabel: "Konsultasi Syariah",
    question: "Akad apa yang aman untuk memulai usaha patungan dengan teman?",
    answer:
      "Gunakan akad Syirkah (Musyarakah) jika semua pihak menyetor modal dan bekerja bersama, atau Mudharabah jika satu pihak menjadi pemodal dan pihak lain menjadi pengelola. Hindari janji imbal hasil tetap berbasis persentase modal agar terhindar dari riba.",
    action: {
      label: "Tanya Akad Usaha ke Berdaya AI",
      type: "assistant",
      mode: "fiqih",
      prompt:
        "Jelaskan perbedaan akad Musyarakah dan Mudharabah yang praktis untuk usaha patungan alumni PHK.",
    },
  },

  // PROSEDUR PENCAIRAN QARDHUL HASAN
  {
    id: "qh-1",
    category: "qardhul-hasan",
    categoryLabel: "Pencairan Qardhul Hasan",
    question: "Apa saja syarat dan dokumen pengajuan Qardhul Hasan (0% bunga)?",
    answer:
      "Program Qardhul Hasan memprioritaskan keluarga terdampak PHK dan rintisan UMKM halal/hijau tanpa bunga, tanpa denda keterlambatan ribawi, dan tanpa jaminan berat.",
    steps: [
      "Identitas diri (KTP) dan bukti singkat terdampak PHK atau surat keterangan RT/RW/DKM.",
      "Ringkasan rencana usaha halal (prioritas jika memiliki aspek hijau atau ramah lingkungan).",
      "Estimasi kebutuhan plafon modal dan kemampuan cicilan pokok bulanan (tenor 6–24 bulan).",
    ],
    action: {
      label: "Ajukan Qardhul Hasan",
      type: "apply",
    },
  },
  {
    id: "qh-2",
    category: "qardhul-hasan",
    categoryLabel: "Pencairan Qardhul Hasan",
    question: "Berapa lama proses verifikasi hingga dana Qardhul Hasan cair?",
    answer:
      "Estimasi proses terdiri dari 4 tahap terukur dengan target penyelesaian sekitar 5–10 hari kerja sejak berkas lengkap diterima.",
    steps: [
      "Hari 1–2: Pemeriksaan awal berkas & kesesuaian data pemohon (Status: Ditinjau).",
      "Hari 3–5: Wawancara singkat & peninjauan akad bebas riba (Status: Verifikasi Fiqih).",
      "Hari 6–7: Penetapan plafon oleh Baitul Maal (Status: Disetujui).",
      "Hari 8–10: Tanda tangan akad Qardh & pencairan bertahap ke rekening pemohon atau pembelian alat (Status: Tersalurkan).",
    ],
    action: {
      label: "Ajukan Sekarang",
      type: "apply",
    },
  },
  {
    id: "qh-3",
    category: "qardhul-hasan",
    categoryLabel: "Pencairan Qardhul Hasan",
    question: "Bagaimana jika usaha sedang sepi saat jadwal pengembalian pokok?",
    answer:
      "Qardhul Hasan tidak mengenakan bunga maupun denda keterlambatan. Pemohon cukup berkomunikasi jujur kepada pendamping Baitul Maal untuk penjadwalan ulang (rescheduling) sesuai kondisi riil usaha, serta mendapat bimbingan pemasaran jamaah.",
    action: {
      label: "Tanya Prosedur ke Berdaya AI",
      type: "assistant",
      mode: "fiqih",
      prompt:
        "Bagaimana mekanisme penjadwalan ulang cicilan pokok Qardhul Hasan jika usaha baru saya sedang mengalami penurunan omzet?",
    },
  },
];

interface HotlineFAQSectionProps {
  onCloseHotline: () => void;
  onOpenApplyModal: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
  onOpenAssistant: (promptText?: string, mode?: AssistantMode) => void;
  onSwitchToCallbackForm: () => void;
}

const CATEGORY_TABS: {
  id: HotlineFAQCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "semua", label: "Semua", icon: HelpCircle },
  { id: "pesangon", label: "Pesangon", icon: Briefcase },
  { id: "syariah", label: "Konsultasi Syariah", icon: Scale },
  { id: "qardhul-hasan", label: "Pencairan Qardh", icon: Coins },
];

export const HotlineFAQSection: React.FC<HotlineFAQSectionProps> = ({
  onCloseHotline,
  onOpenApplyModal,
  onNavigateTab,
  onOpenAssistant,
  onSwitchToCallbackForm,
}) => {
  const { isHaramNight } = useTheme();
  const [selectedCategory, setSelectedCategory] =
    useState<HotlineFAQCategory>("semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(HOTLINE_FAQ_ITEMS[0].id);

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return HOTLINE_FAQ_ITEMS.filter((item) => {
      const matchCat =
        selectedCategory === "semua" || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        (item.steps?.some((s) => s.toLowerCase().includes(q)) ?? false);
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleAction = (item: FAQItem) => {
    if (!item.action) return;
    if (item.action.type === "callback") {
      onSwitchToCallbackForm();
      return;
    }
    onCloseHotline();
    if (item.action.type === "apply") {
      onOpenApplyModal();
    } else if (item.action.type === "tab" && item.action.tab) {
      onNavigateTab(item.action.tab);
    } else if (item.action.type === "assistant") {
      onOpenAssistant(item.action.prompt, item.action.mode);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari pertanyaan: pesangon, zakat, pinjol, syarat cair..."
          className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none ${
            isHaramNight
              ? "bg-[#0f172a] border-amber-500/30 text-slate-100 placeholder-slate-400 focus:border-amber-400"
              : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-emerald-600"
          }`}
        />
      </div>

      {/* Category Filter Segmented Control */}
      <div className="flex flex-wrap items-center gap-1.5">
        {CATEGORY_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedCategory(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? isHaramNight
                    ? "bg-amber-400 text-slate-950 border-amber-400"
                    : "bg-emerald-800 text-white border-emerald-800"
                  : isHaramNight
                  ? "bg-[#10182a] text-slate-300 border-slate-700 hover:border-amber-400/50"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
        {filteredItems.length === 0 ? (
          <div
            className={`py-8 text-center rounded-2xl border text-xs space-y-2 ${
              isHaramNight
                ? "bg-[#0d1424] border-slate-800 text-slate-400"
                : "bg-slate-50 border-slate-200 text-slate-500"
            }`}
          >
            <p>Tidak ditemukan pertanyaan yang cocok dengan kata kunci Anda.</p>
            <button
              type="button"
              onClick={() => {
                onCloseHotline();
                onOpenAssistant(searchQuery.trim() || undefined, "semua");
              }}
              className={`inline-flex items-center gap-1.5 font-bold underline cursor-pointer ${
                isHaramNight ? "text-amber-300" : "text-emerald-700"
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Tanyakan langsung ke Berdaya AI</span>
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors overflow-hidden ${
                  isOpen
                    ? isHaramNight
                      ? "bg-[#101a2e] border-amber-400/45"
                      : "bg-emerald-50/40 border-emerald-300"
                    : isHaramNight
                    ? "bg-[#0c1322] border-slate-800 hover:border-slate-600"
                    : "bg-white border-slate-200 hover:border-emerald-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div
                      className={`text-[11px] font-medium ${
                        isHaramNight ? "text-amber-300/85" : "text-emerald-700"
                      }`}
                    >
                      {item.categoryLabel}
                    </div>
                    <h4
                      className={`text-xs sm:text-sm font-semibold leading-snug ${
                        isHaramNight ? "text-slate-100" : "text-slate-900"
                      }`}
                    >
                      {item.question}
                    </h4>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    } ${isHaramNight ? "text-amber-300" : "text-slate-500"}`}
                  />
                </button>

                {isOpen && (
                  <div
                    className={`px-4 pb-3.5 pt-2 border-t text-xs space-y-2.5 ${
                      isHaramNight
                        ? "border-slate-800/80 text-slate-300"
                        : "border-emerald-100 text-slate-700"
                    }`}
                  >
                    <p className="leading-relaxed">{item.answer}</p>

                    {item.steps && item.steps.length > 0 && (
                      <ol className="list-decimal pl-5 space-y-1 leading-relaxed">
                        {item.steps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    )}

                    {item.action && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => handleAction(item)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                            isHaramNight
                              ? "bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/40"
                              : "bg-emerald-800 hover:bg-emerald-700 text-white"
                          }`}
                        >
                          <span>{item.action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Escalation Strip */}
      <div
        className={`pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
          isHaramNight
            ? "border-slate-800 text-slate-400"
            : "border-slate-200 text-slate-600"
        }`}
      >
        <span>Belum menemukan jawaban yang Anda cari?</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onCloseHotline();
              onOpenAssistant(undefined, "semua");
            }}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold cursor-pointer ${
              isHaramNight
                ? "bg-[#111a2e] border-amber-400/40 text-amber-200 hover:bg-amber-400/15"
                : "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100"
            }`}
          >
            Tanya Berdaya AI
          </button>
          <button
            type="button"
            onClick={onSwitchToCallbackForm}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold cursor-pointer"
          >
            Hubungi Tim Siaga
          </button>
        </div>
      </div>
    </div>
  );
};
