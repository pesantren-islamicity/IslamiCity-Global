import React, { useState, useMemo } from "react";
import {
  Users,
  Wind,
  Trees,
  Coins,
  Award,
  Sparkles,
  Lock,
  Unlock,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Calendar,
  Layers,
  ArrowRight,
  PlusCircle,
  RotateCcw,
  Star,
  Info,
  ExternalLink,
  ChevronRight,
  Filter,
  Trophy,
  Share2,
  Check,
  X,
  PartyPopper,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useEmpowerment } from "../context/EmpowermentContext";

export interface MilestoneItem {
  id: string;
  badgeId: string;
  title: string;
  icon: string;
  threshold: number;
  unit: string;
  track: "lives" | "co2" | "capital";
  description: string;
  perkDescription: string;
  pointsReward: number;
}

export interface ImpactTransaction {
  id: string;
  date: string;
  projectName: string;
  contractType: string;
  amount: number;
  livesImpacted: number;
  co2ReducedKg: number;
  treesEquivalent: number;
  verificationHash: string;
}

// Milestone Definitions
export const IMPACT_MILESTONES: MilestoneItem[] = [
  // Track 1: Jiwa Terbina
  {
    id: "m-lives-5",
    badgeId: "impact-lives-5",
    title: "Pendamping Awal Dhuafa",
    icon: "🌱",
    threshold: 5,
    unit: "Jiwa",
    track: "lives",
    description: "Membina 5 jiwa dhuafa/korban PHK melalui modal kerja produktif.",
    perkDescription: "Akses prioritas laporan perkembangan mustahik bulanan via WhatsApp.",
    pointsReward: 100,
  },
  {
    id: "m-lives-10",
    badgeId: "impact-lives-10",
    title: "Penyelamat Nafkah Berdaya",
    icon: "👥",
    threshold: 10,
    unit: "Jiwa",
    track: "lives",
    description: "Menopang 10 jiwa keluar dari keputusasaan PHK menuju kemandirian wirausaha.",
    perkDescription: "Lencana Khusus Profil 'Musannid Berkah' & Undangan Gathering Muzakki.",
    pointsReward: 200,
  },
  {
    id: "m-lives-25",
    badgeId: "impact-lives-25",
    title: "Pilar Pemberdaya Jamaah",
    icon: "🌟",
    threshold: 25,
    unit: "Jiwa",
    track: "lives",
    description: "Membina 25 jiwa dalam ekosistem konsorsium usaha sirkular syariah.",
    perkDescription: "Hak nominasi program Qardhul Hasan baru untuk kerabat dhuafa terpercaya.",
    pointsReward: 350,
  },
  {
    id: "m-lives-50",
    badgeId: "impact-lives-50",
    title: "Kafalah Akbar Ummat",
    icon: "👑",
    threshold: 50,
    unit: "Jiwa",
    track: "lives",
    description: "Membina 50 jiwa produktif secara mandiri bebas dari jeratan hutang riba.",
    perkDescription: "Sertifikat Khusus Pembina Ekonomi Ummat ditandatangani Dewan Syariah.",
    pointsReward: 500,
  },

  // Track 2: Reduksi Jejak Karbon
  {
    id: "m-co2-25",
    badgeId: "impact-co2-25",
    title: "Pembersih Jejak Karbon",
    icon: "🍃",
    threshold: 25,
    unit: "kg CO₂",
    track: "co2",
    description: "Mereduksi 25 kg emisi karbon lewat solar cart & pengolahan sampah organik.",
    perkDescription: "Sertifikat Digital Audit Emisi Bersih Terverifikasi GHG Scope 3.",
    pointsReward: 100,
  },
  {
    id: "m-co2-50",
    badgeId: "impact-co2-50",
    title: "Penjaga Iklim Amanah",
    icon: "🌍",
    threshold: 50,
    unit: "kg CO₂",
    track: "co2",
    description: "Mencegah 50 kg gas rumah kaca terlepas ke atmosfer sesuai syariat Fiqih Bi'ah.",
    perkDescription: "Voucher diskon 15% produk kemasan ramah lingkungan konsorsium jamaah.",
    pointsReward: 200,
  },
  {
    id: "m-co2-100",
    badgeId: "impact-co2-100",
    title: "Pahlawan Fiqih Bi'ah",
    icon: "🛡️",
    threshold: 100,
    unit: "kg CO₂",
    track: "co2",
    description: "Mencapai tonggak 100 kg CO2 terhindar dengan proyek ekonomi sirkular pasar.",
    perkDescription: "Pohon atas nama Anda ditanam di Hutan Wakaf Masjid binaan Baitul Maal.",
    pointsReward: 350,
  },
  {
    id: "m-co2-250",
    badgeId: "impact-co2-250",
    title: "Sultan Hijau Zero-Emission",
    icon: "⚡",
    threshold: 250,
    unit: "kg CO₂",
    track: "co2",
    description: "Kontribusi besar mereduksi 250 kg CO2 dengan armada solar cart & maggot BSF.",
    perkDescription: "Akses eksklusif dashboard real-time sensor IoT kebun sirkular binaan.",
    pointsReward: 500,
  },

  // Track 3: Modal Disalurkan
  {
    id: "m-capital-500k",
    badgeId: "impact-capital-500k",
    title: "Muhsinin Hijau Perintis",
    icon: "💰",
    threshold: 500000,
    unit: "IDR",
    track: "capital",
    description: "Menyalurkan modal kerja syariah ramah lingkungan minimal Rp 500.000.",
    perkDescription: "Laporan bagi hasil bulanan transparan akad Mudharabah.",
    pointsReward: 150,
  },
  {
    id: "m-capital-1m",
    badgeId: "impact-capital-1m",
    title: "Musannid Modal Berkah",
    icon: "💎",
    threshold: 1000000,
    unit: "IDR",
    track: "capital",
    description: "Menembus kontribusi Rp 1.000.000 untuk pengadaan mesin & bibit usaha sirkular.",
    perkDescription: "Bebas biaya administrasi seumur hidup dalam bursa konsorsium Green Coop.",
    pointsReward: 250,
  },
  {
    id: "m-capital-2.5m",
    badgeId: "impact-capital-2.5m",
    title: "Mujaddid Sirkular Mandiri",
    icon: "🏆",
    threshold: 2500000,
    unit: "IDR",
    track: "capital",
    description: "Menyalurkan Rp 2.500.000 modal produktif rantai pasok halal berkelanjutan.",
    perkDescription: "Hak suara prioritas musyawarah tahunan penetapan proyek Green Coop.",
    pointsReward: 400,
  },
  {
    id: "m-capital-5m",
    badgeId: "impact-capital-5m",
    title: "Wakif Utama Koperasi Hijau",
    icon: "🕌",
    threshold: 5000000,
    unit: "IDR",
    track: "capital",
    description: "Penyertaan modal Rp 5.000.000 menggerakkan skala industri hijau jamaah.",
    perkDescription: "Nama diabadikan pada Prasasti Wakaf Mesin Biokonversi BSF Masjid.",
    pointsReward: 750,
  },
];

const INITIAL_TRANSACTIONS: ImpactTransaction[] = [
  {
    id: "TX-IMP-001",
    date: "16 Agu 2026",
    projectName: "GCP-01 Pengolahan Sampah Maggot BSF",
    contractType: "Syirkah Mudharabah",
    amount: 500000,
    livesImpacted: 5,
    co2ReducedKg: 21.5,
    treesEquivalent: 1.1,
    verificationHash: "0x89e...4b12",
  },
  {
    id: "TX-IMP-002",
    date: "16 Agu 2026",
    projectName: "GP-02 Konsorsium Kemasan Biodegradable Daun",
    contractType: "Pengadaan Kolektif",
    amount: 420000,
    livesImpacted: 4,
    co2ReducedKg: 17.1,
    treesEquivalent: 0.9,
    verificationHash: "0x37c...f901",
  },
];

interface PersonalImpactLedgerProps {
  onOpenExportModal?: () => void;
  className?: string;
}

export const PersonalImpactLedger: React.FC<PersonalImpactLedgerProps> = ({
  onOpenExportModal,
  className = "",
}) => {
  const {
    userProfile,
    currentTier,
    awardPoints,
    simulatedBalance,
    deductBalance,
  } = useEmpowerment();

  // Storage key for user ledger state
  const STORAGE_KEY = `islamicity_impact_ledger_${userProfile.email}`;

  // Initial cumulative baseline metrics
  const [transactions, setTransactions] = useState<ImpactTransaction[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse impact ledger transactions", e);
        }
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  // Track filter state: "all" | "lives" | "co2" | "capital" | "badges"
  const [activeFilter, setActiveFilter] = useState<
    "all" | "lives" | "co2" | "capital" | "badges"
  >("all");

  // Selected milestone for detail modal/tooltip
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);

  // Recently unlocked milestone queue and modal state
  const [celebrationQueue, setCelebrationQueue] = useState<MilestoneItem[]>([]);
  const [currentCelebrationIndex, setCurrentCelebrationIndex] = useState<number>(0);
  const [isCelebrationModalOpen, setIsCelebrationModalOpen] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  // Persisted or latest highlighted milestone for celebration banner
  const [celebrationMilestone, setCelebrationMilestone] =
    useState<MilestoneItem | null>(null);

  // Multi-stage celebration fireworks/confetti
  const fireCelebrationConfetti = () => {
    // Stage 1: Central fountain
    confetti({
      particleCount: 85,
      spread: 95,
      origin: { y: 0.52 },
      colors: ["#10b981", "#34d399", "#f59e0b", "#fbbf24", "#38bdf8", "#ffffff"],
    });

    // Stage 2: Left bottom cannon
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 80,
        origin: { x: 0.12, y: 0.72 },
        colors: ["#10b981", "#fbbf24", "#3b82f6", "#ffffff"],
      });
    }, 220);

    // Stage 3: Right bottom cannon
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 80,
        origin: { x: 0.88, y: 0.72 },
        colors: ["#10b981", "#fbbf24", "#ec4899", "#ffffff"],
      });
    }, 420);
  };

  // Trigger celebration preview on-demand (for testing or previewing the celebration modal)
  const handleTriggerCelebrationPreview = (targetMilestone?: MilestoneItem) => {
    const target = targetMilestone || IMPACT_MILESTONES[1]; // e.g. Penyelamat Nafkah Berdaya
    setCelebrationQueue([target]);
    setCurrentCelebrationIndex(0);
    setCelebrationMilestone(target);
    setIsCelebrationModalOpen(true);
    fireCelebrationConfetti();
  };

  const handleNextCelebration = () => {
    if (currentCelebrationIndex < celebrationQueue.length - 1) {
      const nextIdx = currentCelebrationIndex + 1;
      setCurrentCelebrationIndex(nextIdx);
      setCelebrationMilestone(celebrationQueue[nextIdx]);
      fireCelebrationConfetti();
    } else {
      setIsCelebrationModalOpen(false);
    }
  };

  const handleCloseCelebration = () => {
    setIsCelebrationModalOpen(false);
  };

  const handleShareCelebration = (milestone: MilestoneItem) => {
    const shareText = `🎉 Alhamdulillah! Saya baru saja membuka Lencana Kehormatan '${milestone.title}' di Green Coop BMT Berdaya! (${milestone.threshold} ${milestone.unit} berkah). Mari perkuat pemberdayaan ekonomi ummat dan jaga kelestarian bumi tanpa riba! 🌿✨`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  // Persist transactions to localStorage
  const saveTransactions = (txList: ImpactTransaction[]) => {
    setTransactions(txList);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(txList));
    }
  };

  // Calculate cumulative stats
  const cumulative = useMemo(() => {
    const totalCapital = transactions.reduce((acc, t) => acc + t.amount, 0);
    const totalLives = transactions.reduce((acc, t) => acc + t.livesImpacted, 0);
    const totalCo2 = transactions.reduce((acc, t) => acc + t.co2ReducedKg, 0);
    const totalTrees = transactions.reduce((acc, t) => acc + t.treesEquivalent, 0);

    return {
      totalCapital,
      totalLives,
      totalCo2: parseFloat(totalCo2.toFixed(1)),
      totalTrees: Math.round(totalTrees * 10) / 10,
    };
  }, [transactions]);

  // Check which milestones are reached
  const checkMilestoneStatus = (milestone: MilestoneItem) => {
    let currentVal = 0;
    if (milestone.track === "lives") currentVal = cumulative.totalLives;
    if (milestone.track === "co2") currentVal = cumulative.totalCo2;
    if (milestone.track === "capital") currentVal = cumulative.totalCapital;

    const isReached = currentVal >= milestone.threshold;
    const isUnlockedInProfile = userProfile.unlockedBadgeIds.includes(
      milestone.badgeId
    );
    const progressPct = Math.min(
      100,
      Math.max(0, Math.round((currentVal / milestone.threshold) * 100))
    );

    return {
      currentVal,
      isReached,
      isUnlocked: isReached || isUnlockedInProfile,
      progressPct,
      remaining: Math.max(0, milestone.threshold - currentVal),
    };
  };

  // Helper to trigger confetti and unlock badges
  const handleSimulateContribution = (
    addAmount: number,
    addLives: number,
    addCo2: number,
    addTrees: number,
    projectName: string
  ) => {
    if (simulatedBalance < addAmount) {
      alert(
        `Saldo simulasi Anda (Rp ${simulatedBalance.toLocaleString(
          "id-ID"
        )}) tidak mencukupi untuk kontribusi Rp ${addAmount.toLocaleString(
          "id-ID"
        )}. Silakan isi ulang saldo di menu profil.`
      );
      return;
    }

    const success = deductBalance(addAmount);
    if (!success) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const newTx: ImpactTransaction = {
      id: `TX-IMP-${Date.now().toString().slice(-4)}`,
      date: dateStr,
      projectName,
      contractType: "Syirkah Mudharabah Hijau",
      amount: addAmount,
      livesImpacted: addLives,
      co2ReducedKg: addCo2,
      treesEquivalent: addTrees,
      verificationHash: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random()
        .toString(16)
        .substring(2, 6)}`,
    };

    const nextTxList = [newTx, ...transactions];
    saveTransactions(nextTxList);

    // Calculate updated cumulative stats to check for milestone unlock
    const newCapital = cumulative.totalCapital + addAmount;
    const newLives = cumulative.totalLives + addLives;
    const newCo2 = parseFloat((cumulative.totalCo2 + addCo2).toFixed(1));

    // Find if any milestone was just crossed
    const newlyCrossed: MilestoneItem[] = [];

    IMPACT_MILESTONES.forEach((m) => {
      let oldVal = 0;
      let updatedVal = 0;
      if (m.track === "lives") {
        oldVal = cumulative.totalLives;
        updatedVal = newLives;
      } else if (m.track === "co2") {
        oldVal = cumulative.totalCo2;
        updatedVal = newCo2;
      } else {
        oldVal = cumulative.totalCapital;
        updatedVal = newCapital;
      }

      const wasNotReached = oldVal < m.threshold;
      const isNowReached = updatedVal >= m.threshold;

      if (wasNotReached && isNowReached) {
        newlyCrossed.push(m);
      }
    });

    // Award general impact points
    const earnedPoints = Math.round(addAmount / 2000); // e.g. Rp 100k -> 50 pts
    awardPoints(
      earnedPoints,
      `Penyaluran Modal Dampak: ${projectName}`,
      "Green Coop",
      `Berhasil mendanai Rp ${addAmount.toLocaleString(
        "id-ID"
      )}, membina ${addLives} jiwa dhuafa, dan mereduksi ${addCo2} kg CO2.`
    );

    // If milestone unlocked!
    if (newlyCrossed.length > 0) {
      setCelebrationQueue(newlyCrossed);
      setCurrentCelebrationIndex(0);
      setCelebrationMilestone(newlyCrossed[0]);
      setIsCelebrationModalOpen(true);

      // Award points for all newly crossed milestones
      newlyCrossed.forEach((m) => {
        awardPoints(
          m.pointsReward,
          `Tonggak Dampak Tercapai: ${m.title}!`,
          "Green Coop",
          `Selamat! Anda resmi membuka lencana '${m.title}' (${m.threshold} ${m.unit})!`,
          m.badgeId
        );
      });

      // Grand celebration fireworks and confetti
      fireCelebrationConfetti();
    } else {
      // Gentle mini confetti
      confetti({
        particleCount: 35,
        spread: 50,
        origin: { y: 0.75 },
      });
    }
  };

  // Reset to initial baseline
  const handleResetToBaseline = () => {
    if (
      window.confirm(
        "Reset catatan buku besar dampak ke data awal (9 Jiwa, 38.6 kg CO₂, Rp 920.000)?"
      )
    ) {
      saveTransactions(INITIAL_TRANSACTIONS);
      setCelebrationMilestone(null);
      setCelebrationQueue([]);
      setIsCelebrationModalOpen(false);
    }
  };

  // Group milestones by track
  const livesMilestones = IMPACT_MILESTONES.filter((m) => m.track === "lives");
  const co2Milestones = IMPACT_MILESTONES.filter((m) => m.track === "co2");
  const capitalMilestones = IMPACT_MILESTONES.filter((m) => m.track === "capital");

  // Calculate unlocked badges count
  const unlockedBadgesCount = IMPACT_MILESTONES.filter(
    (m) => checkMilestoneStatus(m).isUnlocked
  ).length;

  return (
    <div
      className={`rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden transition-all space-y-6 ${className}`}
      id="personal-impact-ledger"
    >
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 p-6 sm:p-8 text-white relative overflow-hidden">
        {/* Subtle Decorative Pattern */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -top-10 w-48 h-48 rounded-full bg-teal-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Impact Ledger • Syariah & ESG Fiqih Bi'ah</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white tracking-tight">
                Personal Impact Ledger
              </h2>
              <p className="text-emerald-100/80 text-xs sm:text-sm max-w-2xl leading-relaxed">
                Buku besar jejak kebaikan Anda yang mencatat secara transparan setiap
                jiwa dhuafa yang terbina dan emisi CO₂ yang tereduksi. Buka lencana
                kehormatan saat melampaui tonggak target capaian!
              </p>
            </div>

            {/* User Profile Card Mini */}
            <div className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center gap-3 shrink-0 self-start md:self-auto">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-400 to-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center font-serif shadow-md">
                {userProfile.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-xs sm:text-sm">
                    {userProfile.name}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10px] font-extrabold uppercase">
                    Lvl {currentTier.level} {currentTier.name}
                  </span>
                </div>
                <div className="text-[11px] text-emerald-200/90 flex items-center gap-2 mt-0.5">
                  <span>🏆 {unlockedBadgesCount} / {IMPACT_MILESTONES.length} Lencana</span>
                  <span>•</span>
                  <span>Saldo: Rp {simulatedBalance.toLocaleString("id-ID")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 CUMULATIVE STATS CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {/* 1. Lives Touched */}
            <div className="p-4 rounded-2xl bg-teal-900/60 border border-teal-700/60 backdrop-blur-sm relative overflow-hidden group hover:border-teal-500 transition-colors">
              <div className="flex items-center justify-between text-teal-200 text-xs font-semibold">
                <span>Jiwa Dhuafa Terbina</span>
                <Users className="w-4 h-4 text-teal-300" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-white font-serif">
                  {cumulative.totalLives}
                </span>
                <span className="text-xs text-teal-200 font-medium">Jiwa Mustahik</span>
              </div>
              <div className="mt-2 text-[10px] text-teal-200/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300 shrink-0" />
                <span>
                  {cumulative.totalLives >= 10
                    ? "Target 10 Jiwa Terpenuhi! 🎉"
                    : `Kurang ${10 - cumulative.totalLives} jiwa menuju Penyelamat Nafkah`}
                </span>
              </div>
            </div>

            {/* 2. CO2 Offset */}
            <div className="p-4 rounded-2xl bg-emerald-900/60 border border-emerald-700/60 backdrop-blur-sm relative overflow-hidden group hover:border-emerald-500 transition-colors">
              <div className="flex items-center justify-between text-emerald-200 text-xs font-semibold">
                <span>Reduksi Emisi CO₂</span>
                <Wind className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-white font-serif">
                  {cumulative.totalCo2}
                </span>
                <span className="text-xs text-emerald-200 font-medium">kg CO₂e</span>
              </div>
              <div className="mt-2 text-[10px] text-emerald-200/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-300 shrink-0" />
                <span>
                  {cumulative.totalCo2 >= 50
                    ? "Target 50 kg CO₂ Tercapai! 🌿"
                    : `Kurang ${(50 - cumulative.totalCo2).toFixed(1)} kg menuju Penjaga Iklim`}
                </span>
              </div>
            </div>

            {/* 3. Green Capital */}
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 backdrop-blur-sm relative overflow-hidden group hover:border-amber-400/60 transition-colors">
              <div className="flex items-center justify-between text-slate-300 text-xs font-semibold">
                <span>Total Modal Hijau</span>
                <Coins className="w-4 h-4 text-amber-300" />
              </div>
              <div className="mt-2">
                <span className="text-xl sm:text-2xl font-black text-amber-300 font-serif">
                  Rp {cumulative.totalCapital.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="mt-2 text-[10px] text-slate-300/80 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                <span>
                  {cumulative.totalCapital >= 1000000
                    ? "Target Rp 1 Juta Terpenuhi! 💎"
                    : `Kurang Rp ${(1000000 - cumulative.totalCapital).toLocaleString(
                        "id-ID"
                      )} ke Musannid`}
                </span>
              </div>
            </div>

            {/* 4. Equivalent Trees */}
            <div className="p-4 rounded-2xl bg-lime-950/60 border border-lime-800/60 backdrop-blur-sm relative overflow-hidden group hover:border-lime-500 transition-colors">
              <div className="flex items-center justify-between text-lime-200 text-xs font-semibold">
                <span>Setara Serapan Pohon</span>
                <Trees className="w-4 h-4 text-lime-300" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-lime-300 font-serif">
                  ~{cumulative.totalTrees}
                </span>
                <span className="text-xs text-lime-200 font-medium">Pohon Dewasa</span>
              </div>
              <div className="mt-2 text-[10px] text-lime-200/80 flex items-center gap-1">
                <span>🌳 Tersebar di ekosistem kemitraan Green Coop</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CELEBRATION BANNER (Shows when milestone recently unlocked and modal is dismissed) */}
      {celebrationMilestone && !isCelebrationModalOpen && (
        <div className="mx-6 sm:mx-8 p-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 text-slate-950 shadow-lg border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 rounded-xl bg-white shadow-sm ring-2 ring-amber-300">
              {celebrationMilestone.icon}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider bg-slate-950 text-amber-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <PartyPopper className="w-3 h-3 text-amber-300" />
                  Lencana Baru Terbuka!
                </span>
                <span className="font-bold text-sm sm:text-base">
                  {celebrationMilestone.title}
                </span>
              </div>
              <p className="text-xs text-slate-900 mt-0.5 font-medium">
                {celebrationMilestone.description} • Bonus +{celebrationMilestone.pointsReward} Poin Pemberdayaan!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                setIsCelebrationModalOpen(true);
                fireCelebrationConfetti();
              }}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-950 font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              <span>Buka Animasi Selebrasi</span>
            </button>
            <button
              onClick={() => setCelebrationMilestone(null)}
              className="p-1.5 rounded-xl bg-slate-950/20 hover:bg-slate-950/30 text-slate-900 font-bold transition-colors cursor-pointer"
              title="Tutup notifikasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="px-6 sm:px-8 space-y-6">
        {/* Navigation & Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === "all"
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Semua Jalur Dampak
            </button>
            <button
              onClick={() => setActiveFilter("lives")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeFilter === "lives"
                  ? "bg-teal-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Jiwa Terbina ({cumulative.totalLives})</span>
            </button>
            <button
              onClick={() => setActiveFilter("co2")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeFilter === "co2"
                  ? "bg-emerald-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Wind className="w-3.5 h-3.5" />
              <span>Reduksi CO₂ ({cumulative.totalCo2} kg)</span>
            </button>
            <button
              onClick={() => setActiveFilter("capital")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeFilter === "capital"
                  ? "bg-amber-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Modal Hijau</span>
            </button>
            <button
              onClick={() => setActiveFilter("badges")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeFilter === "badges"
                  ? "bg-purple-700 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Koleksi Lencana ({unlockedBadgesCount})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {onOpenExportModal && (
              <button
                onClick={onOpenExportModal}
                className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 transition-colors cursor-pointer flex items-center gap-1.5"
                title="Unduh laporan dampak dalam bentuk PDF atau CSV resmi"
              >
                <span>Unduh Laporan PDF</span>
              </button>
            )}
            <button
              onClick={handleResetToBaseline}
              className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              title="Reset data buku besar ke nilai awal untuk pengujian"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PROGRESS BARS & MILESTONE TRACKS */}
        {(activeFilter === "all" || activeFilter === "lives") && (
          <div className="p-5 sm:p-6 rounded-2xl bg-teal-50/50 border border-teal-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    Trek 1: Jiwa Dhuafa Terbina & Berdaya Mandiri
                  </h3>
                  <p className="text-xs text-slate-600">
                    Capaian saat ini: <strong>{cumulative.totalLives} Jiwa</strong> binaan dari
                    berbagai sektor Green Coop
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-teal-800 bg-teal-100 px-2.5 py-1 rounded-full">
                  {cumulative.totalLives >= 50
                    ? "Semua Milestone Tuntas 🌟"
                    : `Menuju Milestone ${
                        cumulative.totalLives < 5
                          ? "5 Jiwa"
                          : cumulative.totalLives < 10
                          ? "10 Jiwa"
                          : cumulative.totalLives < 25
                          ? "25 Jiwa"
                          : "50 Jiwa"
                      }`}
                </span>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {livesMilestones.map((m) => {
                const status = checkMilestoneStatus(m);
                return (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMilestone(m)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                      status.isUnlocked
                        ? "bg-white border-teal-400 shadow-sm hover:shadow-md ring-1 ring-teal-300"
                        : "bg-slate-50/80 border-slate-200 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-2xl">{m.icon}</div>
                      {status.isUnlocked ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-teal-600" />
                          <span>Terbuka</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>Terkunci</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs line-clamp-1">
                        {m.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Target: <strong>{m.threshold} Jiwa</strong>
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-600 font-medium">
                        <span>{status.currentVal} / {m.threshold} Jiwa</span>
                        <span>{status.progressPct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            status.isUnlocked ? "bg-teal-600" : "bg-teal-400"
                          }`}
                          style={{ width: `${status.progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2 text-[10px] font-bold text-teal-700 flex items-center justify-between">
                      <span>+{m.pointsReward} Poin</span>
                      <span className="text-slate-400 font-normal">Detail →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(activeFilter === "all" || activeFilter === "co2") && (
          <div className="p-5 sm:p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    Trek 2: Reduksi Jejak Karbon & Pelestarian Alam
                  </h3>
                  <p className="text-xs text-slate-600">
                    Capaian saat ini: <strong>{cumulative.totalCo2} kg CO₂</strong> terhindar
                    dari emisi gas rumah kaca
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                  {cumulative.totalCo2 >= 250
                    ? "Sultan Hijau Kaffah 🌿"
                    : `Menuju Milestone ${
                        cumulative.totalCo2 < 25
                          ? "25 kg"
                          : cumulative.totalCo2 < 50
                          ? "50 kg"
                          : cumulative.totalCo2 < 100
                          ? "100 kg"
                          : "250 kg"
                      }`}
                </span>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {co2Milestones.map((m) => {
                const status = checkMilestoneStatus(m);
                return (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMilestone(m)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                      status.isUnlocked
                        ? "bg-white border-emerald-400 shadow-sm hover:shadow-md ring-1 ring-emerald-300"
                        : "bg-slate-50/80 border-slate-200 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-2xl">{m.icon}</div>
                      {status.isUnlocked ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Terbuka</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>Terkunci</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs line-clamp-1">
                        {m.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Target: <strong>{m.threshold} kg CO₂</strong>
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-600 font-medium">
                        <span>{status.currentVal} / {m.threshold} kg</span>
                        <span>{status.progressPct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            status.isUnlocked ? "bg-emerald-600" : "bg-emerald-400"
                          }`}
                          style={{ width: `${status.progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2 text-[10px] font-bold text-emerald-700 flex items-center justify-between">
                      <span>+{m.pointsReward} Poin</span>
                      <span className="text-slate-400 font-normal">Detail →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(activeFilter === "all" || activeFilter === "capital") && (
          <div className="p-5 sm:p-6 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-xs">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    Trek 3: Modal Produktif & Wakaf Hijau Syariah
                  </h3>
                  <p className="text-xs text-slate-600">
                    Capaian saat ini:{" "}
                    <strong>Rp {cumulative.totalCapital.toLocaleString("id-ID")}</strong> modal
                    bergulir tanpa riba
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                  {cumulative.totalCapital >= 5000000
                    ? "Wakif Utama Akbar 👑"
                    : `Menuju Milestone ${
                        cumulative.totalCapital < 500000
                          ? "Rp 500 Rb"
                          : cumulative.totalCapital < 1000000
                          ? "Rp 1 Juta"
                          : cumulative.totalCapital < 2500000
                          ? "Rp 2,5 Juta"
                          : "Rp 5 Juta"
                      }`}
                </span>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {capitalMilestones.map((m) => {
                const status = checkMilestoneStatus(m);
                return (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMilestone(m)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                      status.isUnlocked
                        ? "bg-white border-amber-400 shadow-sm hover:shadow-md ring-1 ring-amber-300"
                        : "bg-slate-50/80 border-slate-200 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-2xl">{m.icon}</div>
                      {status.isUnlocked ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-amber-700" />
                          <span>Terbuka</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-full">
                          <Lock className="w-3 h-3 text-slate-400" />
                          <span>Terkunci</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 space-y-1">
                      <h4 className="font-bold text-slate-900 text-xs line-clamp-1">
                        {m.title}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Target: <strong>Rp {(m.threshold / 1000).toLocaleString("id-ID")} Rb</strong>
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-2.5 space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-600 font-medium">
                        <span>
                          Rp {(status.currentVal / 1000).toLocaleString("id-ID")}k /{" "}
                          {(m.threshold / 1000).toLocaleString("id-ID")}k
                        </span>
                        <span>{status.progressPct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            status.isUnlocked ? "bg-amber-500" : "bg-amber-300"
                          }`}
                          style={{ width: `${status.progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2 text-[10px] font-bold text-amber-700 flex items-center justify-between">
                      <span>+{m.pointsReward} Poin</span>
                      <span className="text-slate-400 font-normal">Detail →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* BADGES GALLERY VIEW (When user clicks 'Koleksi Lencana') */}
        {activeFilter === "badges" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Lencana Prestasi Dampak Personal Anda
                </h3>
                <p className="text-xs text-slate-500">
                  {unlockedBadgesCount} dari {IMPACT_MILESTONES.length} lencana telah terbuka
                </p>
              </div>
              <span className="text-xs font-bold text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                Peringkat: Lvl {currentTier.level} {currentTier.name}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {IMPACT_MILESTONES.map((m) => {
                const status = checkMilestoneStatus(m);
                return (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMilestone(m)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      status.isUnlocked
                        ? "bg-gradient-to-br from-amber-50/50 via-white to-emerald-50/40 border-amber-300 shadow-sm hover:shadow-md ring-1 ring-amber-200"
                        : "bg-slate-50 border-slate-200 opacity-60 hover:opacity-90"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-xs shrink-0 ${
                          status.isUnlocked
                            ? "bg-amber-400/20 border border-amber-300 text-amber-900"
                            : "bg-slate-200 text-slate-400"
                        }`}
                      >
                        {m.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                            {m.title}
                          </h4>
                          {status.isUnlocked && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 leading-tight">
                          {m.description}
                        </p>
                        <div className="pt-1 flex items-center justify-between text-[10px]">
                          <span className="font-bold text-emerald-700">
                            +{m.pointsReward} Poin
                          </span>
                          <span
                            className={`font-semibold ${
                              status.isUnlocked
                                ? "text-emerald-700"
                                : "text-slate-400"
                            }`}
                          >
                            {status.isUnlocked
                              ? "Sudah Terbuka ✓"
                              : `Kurang ${
                                  m.track === "capital"
                                    ? `Rp ${status.remaining.toLocaleString("id-ID")}`
                                    : `${status.remaining} ${m.unit}`
                                }`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* INTERACTIVE ACTION HUB: SIMULATE IMPACT CONTRIBUTION */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-teal-950 text-white space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-teal-800/80 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulasi & Akselerasi Dampak Nyata</span>
              </div>
              <h3 className="text-lg font-bold text-white font-serif mt-0.5">
                Tunaikan Kontribusi Tambahan & Buka Lencana Berikutnya
              </h3>
              <p className="text-xs text-slate-300 max-w-xl">
                Coba tambahkan modal mikro syariah untuk melihat progress bar terisi,
                melampaui target, dan memicu pelepasan lencana serta poin keberkahan.
              </p>
            </div>

            <div className="text-right bg-white/10 px-3 py-2 rounded-xl backdrop-blur-xs border border-white/10 shrink-0 self-start sm:self-auto">
              <span className="text-[10px] text-emerald-200 block uppercase">
                Saldo Tersedia Anda
              </span>
              <strong className="text-sm font-bold text-amber-300">
                Rp {simulatedBalance.toLocaleString("id-ID")}
              </strong>
            </div>
          </div>

          {/* Quick Action Contribution Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Quick Option 1 */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-teal-400/80 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-teal-300">
                  <span>Paket 1: Bibit Usaha BSF</span>
                  <span className="text-amber-300">Rp 100.000</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-teal-300" />
                    <span>+1 Jiwa Dhuafa Terbina</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-emerald-300" />
                    <span>+4.2 kg CO₂ Tereduksi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-300" />
                    <span>+50 Poin Pemberdayaan</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  handleSimulateContribution(
                    100000,
                    1,
                    4.2,
                    0.2,
                    "Pemberian Bibit Biokonversi Maggot BSF"
                  )
                }
                className="w-full py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Salurkan Rp 100.000</span>
              </button>
            </div>

            {/* Quick Option 2 */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/80 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                  <span>Paket 2: Solar Panel Gerobak</span>
                  <span className="text-amber-300">Rp 250.000</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-teal-300" />
                    <span>+3 Jiwa Mandiri Berdaya</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-emerald-300" />
                    <span>+11.5 kg CO₂ Tereduksi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-300" />
                    <span>+125 Poin Pemberdayaan</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  handleSimulateContribution(
                    250000,
                    3,
                    11.5,
                    0.6,
                    "Konsorsium Panel Surya Solar Cart Rooftop"
                  )
                }
                className="w-full py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Salurkan Rp 250.000</span>
              </button>
            </div>

            {/* Quick Option 3 */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/80 transition-all flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                  <span>Paket 3: Sentra Jamur & Bio-Kompos</span>
                  <span className="text-amber-300">Rp 500.000</span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-teal-300" />
                    <span>+6 Jiwa Terentas dari PHK</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Wind className="w-3.5 h-3.5 text-emerald-300" />
                    <span>+23.0 kg CO₂ Tereduksi</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-300" />
                    <span>+250 Poin Pemberdayaan</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  handleSimulateContribution(
                    500000,
                    6,
                    23.0,
                    1.2,
                    "Penyertaan Modal Sentra Jamur & Bio-Kompos"
                  )
                }
                className="w-full py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Salurkan Rp 500.000</span>
              </button>
            </div>
          </div>

          {/* Quick Testing & Celebration Preview Toolbar */}
          <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                Saat kontribusi melampaui ambang batas (contoh: Paket 1 langsung mencapai 10 Jiwa & Rp 1 Juta), animasi selebrasi lencana akan otomatis muncul!
              </span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={() => handleTriggerCelebrationPreview()}
                className="w-full sm:w-auto px-3.5 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 hover:text-amber-200 border border-amber-400/40 font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                title="Buka animasi selebrasi lencana secara langsung untuk pratinjau"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Uji Animasi Selebrasi 🎉</span>
              </button>
              <button
                onClick={handleResetToBaseline}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white font-medium transition-colors cursor-pointer flex items-center gap-1"
                title="Reset kembali ke data awal (9 Jiwa, 38.6 kg CO2, Rp 920.000)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Awal</span>
              </button>
            </div>
          </div>
        </div>

        {/* MUTASI BUKU BESAR DAMPAK (TRANSACTION AUDIT LEDGER) */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-serif">
                Buku Mutasi Penyaluran & Audit Dampak
              </h3>
              <p className="text-xs text-slate-500">
                Riwayat catatan ledger yang diverifikasi dengan segel hash audit syariah
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Total {transactions.length} Entri Tercatat
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Tanggal & Ref</th>
                  <th className="py-3 px-4">Alokasi Proyek Hijau</th>
                  <th className="py-3 px-4">Akad Syariah</th>
                  <th className="py-3 px-4 text-right">Modal Disalurkan</th>
                  <th className="py-3 px-4 text-center">Jiwa Terbina</th>
                  <th className="py-3 px-4 text-center">Reduksi CO₂</th>
                  <th className="py-3 px-4 text-center">Hash Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-800">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-bold text-slate-900">{tx.date}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{tx.id}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{tx.projectName}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium text-[10px]">
                        {tx.contractType}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-amber-700 whitespace-nowrap">
                      Rp {tx.amount.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="font-bold text-teal-700">+{tx.livesImpacted} Jiwa</span>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="font-bold text-emerald-700">+{tx.co2ReducedKg} kg</span>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <span className="font-mono text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                        {tx.verificationHash}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MILESTONE DETAIL MODAL */}
      {selectedMilestone && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="text-4xl p-2.5 rounded-2xl bg-amber-50 border border-amber-200">
                  {selectedMilestone.icon}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    Milestone {selectedMilestone.track.toUpperCase()}
                  </span>
                  <h3 className="font-bold text-slate-900 text-lg font-serif">
                    {selectedMilestone.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedMilestone(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                {selectedMilestone.description}
              </div>

              {/* Status & Progress */}
              {(() => {
                const s = checkMilestoneStatus(selectedMilestone);
                return (
                  <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-teal-900">
                      <span>Status Capaian:</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] ${
                          s.isUnlocked
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-300 text-slate-700"
                        }`}
                      >
                        {s.isUnlocked ? "Tuntas / Terbuka" : "Belum Terpenuhi"}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-teal-200 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full"
                        style={{ width: `${s.progressPct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-teal-800 font-medium">
                      <span>
                        Terkumpul:{" "}
                        {selectedMilestone.track === "capital"
                          ? `Rp ${s.currentVal.toLocaleString("id-ID")}`
                          : `${s.currentVal} ${selectedMilestone.unit}`}
                      </span>
                      <span>
                        Target:{" "}
                        {selectedMilestone.track === "capital"
                          ? `Rp ${selectedMilestone.threshold.toLocaleString("id-ID")}`
                          : `${selectedMilestone.threshold} ${selectedMilestone.unit}`}
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* Perk Description */}
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-amber-800">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  Hak Istimewa & Manfaat Lencana:
                </span>
                <p>{selectedMilestone.perkDescription}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <span>Reward: <strong>+{selectedMilestone.pointsReward} Poin</strong></span>
                <span>ID Lencana: <code className="font-mono text-[10px]">{selectedMilestone.badgeId}</code></span>
              </div>
            </div>

            <button
              onClick={() => setSelectedMilestone(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Tutup Rincian
            </button>
          </div>
        </div>
      )}

      {/* CELEBRATORY ACHIEVEMENT BADGE UNLOCK MODAL */}
      {isCelebrationModalOpen && celebrationMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-300">
          {/* Animated Ambient Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-emerald-500/10 to-transparent pointer-events-none" />

          <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900 via-teal-950 to-slate-950 border-2 border-amber-400/80 rounded-3xl p-6 sm:p-8 text-white shadow-2xl shadow-amber-500/20 overflow-hidden text-center animate-in zoom-in-95 duration-300">
            {/* Ambient background light bursts */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={handleCloseCelebration}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              title="Tutup selebrasi"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Multi-milestone Queue Indicator */}
            {celebrationQueue.length > 1 && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  Lencana {currentCelebrationIndex + 1} dari {celebrationQueue.length} Terbuka!
                </span>
              </div>
            )}

            {/* Animated Trophy & Badge Medallion */}
            <div className="relative mx-auto my-3 w-28 h-28 flex items-center justify-center">
              {/* Pulsing golden halo ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-emerald-400 blur-md opacity-75 animate-pulse" />
              {/* Outer medallion container */}
              <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 p-1 shadow-2xl ring-4 ring-amber-300/60 flex items-center justify-center transform hover:scale-105 transition-all">
                <div className="w-full h-full bg-slate-900 rounded-2xl flex items-center justify-center text-5xl">
                  {celebrationMilestone.icon}
                </div>
              </div>
              {/* Corner mini trophy icon */}
              <div className="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 rounded-full p-1.5 shadow-lg border-2 border-slate-900 animate-bounce">
                <Trophy className="w-4 h-4 fill-slate-950" />
              </div>
            </div>

            {/* Celebration Title Pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 text-xs font-black tracking-wider uppercase shadow-md mb-2">
              <PartyPopper className="w-4 h-4" />
              <span>Milestone Terlampaui!</span>
            </div>

            {/* Badge Title */}
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-amber-300 drop-shadow-sm tracking-tight">
              {celebrationMilestone.title}
            </h2>

            {/* Metric Achieved */}
            <div className="mt-2 inline-flex items-center gap-2 px-3.5 py-1 rounded-xl bg-white/10 text-white text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                Target Terpenuhi: <strong>{celebrationMilestone.threshold} {celebrationMilestone.unit}</strong>
              </span>
            </div>

            {/* Badge Description */}
            <p className="mt-3 text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md mx-auto">
              {celebrationMilestone.description}
            </p>

            {/* Perks & Points Reward Card */}
            <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-amber-400/30 text-left space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Hak Istimewa Lencana Baru:</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px]">
                  +{celebrationMilestone.pointsReward} Poin Berdaya
                </span>
              </div>
              <p className="text-xs text-amber-100/90 font-medium leading-relaxed">
                {celebrationMilestone.perkDescription}
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-[11px] text-emerald-300 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Lencana otomatis aktif di kartu profil anggota & audit publik</span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                onClick={() => handleShareCelebration(celebrationMilestone)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-300">Tersalin ke Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-amber-300" />
                    <span>Bagikan Prestasi</span>
                  </>
                )}
              </button>

              <button
                onClick={fireCelebrationConfetti}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold border border-amber-400/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                title="Tembak kembang api & konfeti lagi"
              >
                <Sparkles className="w-4 h-4" />
                <span>Tembak Konfeti Lagi 🎉</span>
              </button>

              <button
                onClick={handleNextCelebration}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:from-amber-300 hover:to-emerald-300 text-slate-950 text-xs font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>
                  {currentCelebrationIndex < celebrationQueue.length - 1
                    ? "Lencana Berikutnya →"
                    : "Klaim & Lanjutkan"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
