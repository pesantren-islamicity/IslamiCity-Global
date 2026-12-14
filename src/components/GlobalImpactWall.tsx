import React, { useState, useRef } from "react";
import {
  TrendingUp,
  Leaf,
  CheckCircle2,
  Coins,
  Sparkles,
  Heart,
  Share2,
  Award,
  Filter,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  ExternalLink,
  ShieldCheck,
  Building2,
  Users,
  Flame,
  Radio,
  Search,
  X,
  Copy,
  Check,
  Zap,
  GraduationCap,
  Layers,
  RotateCcw,
} from "lucide-react";
import { GlobalMilestone, GlobalMilestoneFilterGroup, MilestoneCategory } from "../types";
import { initialGlobalMilestones } from "../data/mockData";
import { useEmpowerment } from "../context/EmpowermentContext";
import confetti from "canvas-confetti";

interface GlobalImpactWallProps {
  onNavigateToProjects?: () => void;
  onNavigateToGreenCoop?: () => void;
  onNavigateToFinance?: () => void;
  onNavigateToAcademy?: () => void;
}

const getMilestoneGroup = (
  category: MilestoneCategory
): Exclude<GlobalMilestoneFilterGroup, "semua"> => {
  switch (category) {
    case "pendanaan":
    case "proyek_target":
    case "eco_audit":
    case "wakaf_mesin":
      return "investasi_hijau";
    case "qardhul_hasan":
    case "umkm_mandiri":
      return "qardhul_hasan";
    case "pelatihan_umat":
      return "pelatihan_umat";
  }
};

export const GlobalImpactWall: React.FC<GlobalImpactWallProps> = ({
  onNavigateToProjects,
  onNavigateToGreenCoop,
  onNavigateToFinance,
  onNavigateToAcademy,
}) => {
  const { awardPoints, userProfile } = useEmpowerment();

  const [milestones, setMilestones] = useState<GlobalMilestone[]>(initialGlobalMilestones);
  const [selectedCategory, setSelectedCategory] = useState<GlobalMilestoneFilterGroup>("semua");
  const [selectedSubCategory, setSelectedSubCategory] = useState<"all" | MilestoneCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPlaying, setIsPlaying] = useState(true);
  const [scrollSpeed, setScrollSpeed] = useState<"normal" | "slow" | "fast">("normal");
  const [viewMode, setViewMode] = useState<"ticker" | "grid">("ticker");

  // Modal states
  const [selectedMilestone, setSelectedMilestone] = useState<GlobalMilestone | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // New Milestone Submission Form State
  const [newActorName, setNewActorName] = useState(userProfile.name || "Ahmad Syakir");
  const [newCity, setNewCity] = useState(userProfile.city || "Jakarta");
  const [newCategory, setNewCategory] = useState<MilestoneCategory>("pendanaan");
  const [newProjectTitle, setNewProjectTitle] = useState("Sentra Maggot BSF Mandiri Jamaah");
  const [newMetric, setNewMetric] = useState("Rp 5.000.000");
  const [newQuote, setNewQuote] = useState(
    "Alhamdulillah, penyertaan modal syariah untuk kemandirian pakan lokal."
  );

  const tickerContainerRef = useRef<HTMLDivElement>(null);

  // Category counts for primary filter buttons
  const categoryCounts = {
    semua: milestones.length,
    investasi_hijau: milestones.filter((m) => getMilestoneGroup(m.category) === "investasi_hijau")
      .length,
    qardhul_hasan: milestones.filter((m) => getMilestoneGroup(m.category) === "qardhul_hasan")
      .length,
    pelatihan_umat: milestones.filter((m) => getMilestoneGroup(m.category) === "pelatihan_umat")
      .length,
  };

  // Filtered milestones
  const filteredMilestones = milestones.filter((m) => {
    const matchesGroup =
      selectedCategory === "semua" || getMilestoneGroup(m.category) === selectedCategory;
    const matchesSub = selectedSubCategory === "all" || m.category === selectedSubCategory;
    const matchesSearch =
      m.actorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.actorCity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.actionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSub && matchesSearch;
  });

  // Ensure smooth seamless loop even when filtered list has fewer items
  const marqueeHalfSet = React.useMemo(() => {
    if (filteredMilestones.length === 0) return [];
    const repeated: GlobalMilestone[] = [];
    while (repeated.length < Math.max(6, filteredMilestones.length)) {
      repeated.push(...filteredMilestones);
    }
    return repeated;
  }, [filteredMilestones]);

  const handleSelectCategory = (group: GlobalMilestoneFilterGroup) => {
    setSelectedCategory(group);
    setSelectedSubCategory("all");
  };

  const handleOpenSubmitModal = () => {
    if (selectedCategory === "qardhul_hasan") {
      setNewCategory("qardhul_hasan");
    } else if (selectedCategory === "pelatihan_umat") {
      setNewCategory("pelatihan_umat");
    } else {
      setNewCategory("pendanaan");
    }
    setIsSubmitModalOpen(true);
  };

  // Reaction handler (Barakallah / Takbir)
  const handleReactMilestone = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      confetti({
        particleCount: 28,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#10b981", "#f59e0b", "#065f46", "#34d399"],
      });
    } catch {
      // ignore
    }

    setMilestones((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const isReacted = item.userReacted;
          return {
            ...item,
            reactionsCount: isReacted ? item.reactionsCount - 1 : item.reactionsCount + 1,
            userReacted: !isReacted,
          };
        }
        return item;
      })
    );

    if (selectedMilestone && selectedMilestone.id === id) {
      setSelectedMilestone((prev) =>
        prev
          ? {
              ...prev,
              reactionsCount: prev.userReacted ? prev.reactionsCount - 1 : prev.reactionsCount + 1,
              userReacted: !prev.userReacted,
            }
          : null
      );
    }
  };

  // Submit new milestone simulation
  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();

    const categoryLabels: Record<MilestoneCategory, string> = {
      pendanaan: "Pendanaan Startup Hijau",
      proyek_target: "Target 100% Tercapai",
      eco_audit: "Audit Reduksi Karbon",
      qardhul_hasan: "Qardhul Hasan Tersalurkan",
      wakaf_mesin: "Wakaf Mesin Produktif",
      umkm_mandiri: "Mustahik Berdaya Mandiri",
      pelatihan_umat: "Pelatihan Umat & Vokasi",
    };

    const actionTexts: Record<MilestoneCategory, string> = {
      pendanaan: "menyalurkan pembiayaan syariah mudharabah",
      proyek_target: "berhasil menuntaskan target pendanaan 100%",
      eco_audit: "meraih milestone pengurangan jejak karbon",
      qardhul_hasan: "mencairkan dana Qardhul Hasan bebas riba",
      wakaf_mesin: "menuntaskan kuota wakaf mesin produktif",
      umkm_mandiri: "berhasil lulus dari mustahik menjadi muzakki",
      pelatihan_umat: "menuntaskan program pelatihan & kaderisasi umat",
    };

    const metricTypes: Record<MilestoneCategory, GlobalMilestone["metricType"]> = {
      pendanaan: "amount",
      proyek_target: "percent",
      eco_audit: "co2",
      qardhul_hasan: "amount",
      wakaf_mesin: "percent",
      umkm_mandiri: "jobs",
      pelatihan_umat: "jobs",
    };

    const newMilestoneObj: GlobalMilestone = {
      id: `milestone-${Date.now()}`,
      category: newCategory,
      categoryLabel: categoryLabels[newCategory],
      actorName: newActorName.trim() || "Muhsinin Berdaya",
      actorCity: newCity.trim() || "Indonesia",
      actorRole: userProfile.role || "Anggota Komunitas Hijau",
      projectTitle: newProjectTitle.trim() || "Inisiatif Hijau Jamaah",
      actionText: actionTexts[newCategory],
      highlightMetric: newMetric.trim() || "Milestone Baru",
      metricType: metricTypes[newCategory],
      timestamp: "Baru saja",
      reactionsCount: 1,
      userReacted: true,
      impactQuote: newQuote.trim(),
      verifiedBy: "Dewan Pengawas BMT Berdaya",
    };

    setMilestones((prev) => [newMilestoneObj, ...prev]);
    setIsSubmitModalOpen(false);

    awardPoints(
      50,
      "Laporan Milestone Komunitas",
      "Green Coop",
      `Berbagi pencapaian berdaya umat: ${newProjectTitle}.`,
      "green-pioneer"
    );

    try {
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#10b981", "#f59e0b", "#3b82f6", "#14b8a6"],
      });
    } catch {
      // ignore
    }
  };

  // Scroll ticker manually
  const scrollTicker = (direction: "left" | "right") => {
    if (tickerContainerRef.current) {
      const scrollAmount = direction === "left" ? -350 : 350;
      tickerContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const getCategoryTheme = (category: MilestoneCategory) => {
    switch (category) {
      case "pendanaan":
        return {
          icon: <Coins className="w-4 h-4 text-emerald-400" />,
          accent: "text-emerald-400 border-emerald-500/40 bg-emerald-950/60",
          cardBorder: "hover:border-emerald-400/60",
        };
      case "proyek_target":
        return {
          icon: <Zap className="w-4 h-4 text-amber-400" />,
          accent: "text-amber-400 border-amber-500/40 bg-amber-950/60",
          cardBorder: "hover:border-amber-400/60",
        };
      case "eco_audit":
        return {
          icon: <Leaf className="w-4 h-4 text-lime-400" />,
          accent: "text-lime-400 border-lime-500/40 bg-lime-950/60",
          cardBorder: "hover:border-lime-400/60",
        };
      case "qardhul_hasan":
        return {
          icon: <Heart className="w-4 h-4 text-teal-400" />,
          accent: "text-teal-400 border-teal-500/40 bg-teal-950/60",
          cardBorder: "hover:border-teal-400/60",
        };
      case "wakaf_mesin":
        return {
          icon: <Building2 className="w-4 h-4 text-cyan-400" />,
          accent: "text-cyan-400 border-cyan-500/40 bg-cyan-950/60",
          cardBorder: "hover:border-cyan-400/60",
        };
      case "umkm_mandiri":
        return {
          icon: <Award className="w-4 h-4 text-rose-400" />,
          accent: "text-rose-400 border-rose-500/40 bg-rose-950/60",
          cardBorder: "hover:border-rose-400/60",
        };
      case "pelatihan_umat":
        return {
          icon: <GraduationCap className="w-4 h-4 text-indigo-400" />,
          accent: "text-indigo-400 border-indigo-500/40 bg-indigo-950/60",
          cardBorder: "hover:border-indigo-400/60",
        };
    }
  };

  const copyShareText = (m: GlobalMilestone) => {
    const text = `🌟 [Milestone Berdaya Umat] 🌟\n${m.actorName} (${m.actorCity}) ${m.actionText} pada proyek: "${m.projectTitle}" dengan capaian ${m.highlightMetric}!\n\n"${m.impactQuote || ""}"\n\nTerverifikasi oleh ${m.verifiedBy} • Bergabung di Green Coop & BMT Berdaya global.islamicity.tv`;
    navigator.clipboard.writeText(text);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2200);
  };

  // Speed class
  const speedClass =
    scrollSpeed === "slow"
      ? "animate-marquee-slow"
      : scrollSpeed === "fast"
      ? "animate-marquee-fast"
      : "";

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 border border-emerald-700/60 shadow-2xl text-white">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 -mb-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 p-5 sm:p-7 space-y-5">
        {/* Top Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-emerald-800/60">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                Live Community Feed
              </span>
              <span className="text-slate-500 text-xs">·</span>
              <span className="text-xs text-emerald-300 font-medium">BMT Berdaya Ecosystem</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-white flex items-center gap-2.5">
              <span>Global Impact Wall</span>
              <span className="text-sm font-sans font-normal text-emerald-300/80 px-2.5 py-0.5 rounded-full bg-emerald-900/70 border border-emerald-600/50">
                Dinding Dampak Umat
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Ticker real-time pencapaian dan terobosan <em>Berdaya</em> oleh para anggota, investor
              syariah, dan pelaku usaha hijau di seluruh Indonesia.
            </p>
          </div>

          {/* Quick Global Impact Metrics Cluster */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs">
            <div className="px-3 py-2 rounded-xl bg-slate-900/80 border border-emerald-800/80">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Milestones</div>
              <div className="text-sm sm:text-base font-bold text-amber-300">1.847+ Terverifikasi</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-900/80 border border-emerald-800/80">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Dana Terhimpun</div>
              <div className="text-sm sm:text-base font-bold text-emerald-300">Rp 3,42 Miliar</div>
            </div>
            <div className="px-3 py-2 rounded-xl bg-slate-900/80 border border-emerald-800/80">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">CO2 Dicegah</div>
              <div className="text-sm sm:text-base font-bold text-lime-300">182,4 Ton</div>
            </div>
          </div>
        </div>

        {/* Control Toolbar: View Toggle, Filters, Play/Pause, Speed, Add Milestone */}
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Primary Category Filter Buttons */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter milestone berdasarkan kategori"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 mr-1">
                <Filter className="w-3.5 h-3.5 text-emerald-400" />
                <span>Filter:</span>
              </span>

              {[
                {
                  id: "semua" as const,
                  label: "Semua",
                  count: categoryCounts.semua,
                  icon: <Layers className="w-3.5 h-3.5" />,
                  activeClass: "bg-emerald-600 text-white shadow-md shadow-emerald-950 border-emerald-500",
                },
                {
                  id: "investasi_hijau" as const,
                  label: "Investasi Hijau",
                  count: categoryCounts.investasi_hijau,
                  icon: <Leaf className="w-3.5 h-3.5" />,
                  activeClass: "bg-lime-600 text-slate-950 shadow-md shadow-lime-950 border-lime-400",
                },
                {
                  id: "qardhul_hasan" as const,
                  label: "Qardhul Hasan",
                  count: categoryCounts.qardhul_hasan,
                  icon: <Heart className="w-3.5 h-3.5" />,
                  activeClass: "bg-teal-500 text-slate-950 shadow-md shadow-teal-950 border-teal-300",
                },
                {
                  id: "pelatihan_umat" as const,
                  label: "Pelatihan Umat",
                  count: categoryCounts.pelatihan_umat,
                  icon: <GraduationCap className="w-3.5 h-3.5" />,
                  activeClass: "bg-amber-400 text-slate-950 shadow-md shadow-amber-950 border-amber-300",
                },
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectCategory(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                      isActive
                        ? tab.activeClass
                        : "bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-700/70"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] font-bold ${
                        isActive ? "opacity-90" : "text-slate-400"
                      }`}
                    >
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>

          {/* Right Toolbar Actions */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            {/* View Mode Toggle: Ticker vs Grid */}
            <div className="p-0.5 rounded-lg bg-slate-900/90 border border-slate-700/80 flex items-center">
              <button
                onClick={() => setViewMode("ticker")}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === "ticker"
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Tampilan Ticker Berjalan"
              >
                Ticker
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Tampilan Dinding Kotak"
              >
                Dinding Grid
              </button>
            </div>

            {/* Ticker Controls (Only when in Ticker mode) */}
            {viewMode === "ticker" && (
              <>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title={isPlaying ? "Jeda Ticker (Pause)" : "Jalankan Ticker (Play)"}
                  aria-label={isPlaying ? "Jeda Ticker" : "Jalankan Ticker"}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-amber-300" />}
                </button>

                {/* Speed Toggle */}
                <button
                  onClick={() =>
                    setScrollSpeed((prev) =>
                      prev === "normal" ? "slow" : prev === "slow" ? "fast" : "normal"
                    )
                  }
                  className="px-2 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Kecepatan scroll ticker"
                >
                  {scrollSpeed === "normal"
                    ? "Normal"
                    : scrollSpeed === "slow"
                    ? "Santai"
                    : "Cepat"}
                </button>

                {/* Manual Scroll Buttons */}
                <button
                  onClick={() => scrollTicker("left")}
                  className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Geser ke kiri"
                  aria-label="Geser ke kiri"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => scrollTicker("right")}
                  className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Geser ke kanan"
                  aria-label="Geser ke kanan"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}

            {/* Add Milestone Trigger */}
            <button
              onClick={handleOpenSubmitModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer transform active:scale-95"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Simulasi Milestone</span>
            </button>
          </div>
          </div>

          {/* Sub-category Filter Row (when Investasi Hijau or Qardhul Hasan is selected) & Active Status */}
          {(selectedCategory === "investasi_hijau" || selectedCategory === "qardhul_hasan") && (
            <div className="flex flex-wrap items-center gap-1.5 pl-1">
              <span className="text-[11px] text-slate-400 mr-1">Sub-kategori:</span>
              {(selectedCategory === "investasi_hijau"
                ? [
                    { id: "all" as const, label: "Semua Investasi Hijau" },
                    { id: "pendanaan" as const, label: "Pendanaan Startup" },
                    { id: "proyek_target" as const, label: "Target 100%" },
                    { id: "eco_audit" as const, label: "Reduksi CO2" },
                    { id: "wakaf_mesin" as const, label: "Wakaf Mesin" },
                  ]
                : [
                    { id: "all" as const, label: "Semua Qardhul Hasan" },
                    { id: "qardhul_hasan" as const, label: "Penyaluran Modal" },
                    { id: "umkm_mandiri" as const, label: "Pelunasan & Naik Kelas" },
                  ]
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubCategory(sub.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                    selectedSubCategory === sub.id
                      ? "bg-emerald-800/90 text-emerald-100 border border-emerald-500/60"
                      : "bg-slate-900/50 text-slate-400 hover:text-slate-200 border border-slate-800"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {/* Active Filter Status Bar */}
          {(selectedCategory !== "semua" || searchQuery.trim() !== "") && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-slate-900/70 border border-emerald-800/60 text-xs text-slate-300">
              <span>
                Menampilkan <strong className="text-emerald-300">{filteredMilestones.length}</strong>{" "}
                dari {milestones.length} milestone
                {selectedCategory !== "semua" && (
                  <>
                    {" · "}Kategori:{" "}
                    <strong className="text-amber-300">
                      {selectedCategory === "investasi_hijau"
                        ? "Investasi Hijau"
                        : selectedCategory === "qardhul_hasan"
                        ? "Qardhul Hasan"
                        : "Pelatihan Umat"}
                    </strong>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("semua");
                  setSelectedSubCategory("all");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Tampilkan Semua</span>
              </button>
            </div>
          )}
        </div>

        {/* Search Bar if Grid Mode */}
        {viewMode === "grid" && (
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari milestone berdasarkan nama anggota, kota, atau judul proyek..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        )}

        {/* 1. SCROLLING TICKER DISPLAY MODE */}
        {viewMode === "ticker" && (
          <div
            ref={tickerContainerRef}
            className="overflow-x-hidden relative py-2 select-none group"
            onMouseEnter={() => {}}
          >
            {filteredMilestones.length === 0 ? (
              <div className="py-10 text-center text-slate-400 space-y-2">
                <Leaf className="w-7 h-7 text-slate-600 mx-auto" />
                <p className="text-xs sm:text-sm">
                  Belum ada milestone pada kategori atau pencarian ini.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("semua");
                    setSelectedSubCategory("all");
                    setSearchQuery("");
                  }}
                  className="text-xs text-emerald-400 underline font-medium cursor-pointer"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <>
                {/* Edge Blur Gradients */}
                <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

                {/* Moving Track */}
                <div
                  key={`${selectedCategory}-${selectedSubCategory}-${filteredMilestones.length}`}
                  className={`flex items-stretch gap-3.5 animate-marquee ${speedClass} ${
                    !isPlaying ? "animate-marquee-paused" : ""
                  }`}
                >
                  {/* Render half-set twice to guarantee seamless loop across any screen width */}
                  {[...marqueeHalfSet, ...marqueeHalfSet].map((milestone, idx) => {
                const theme = getCategoryTheme(milestone.category);
                return (
                  <div
                    key={`${milestone.id}-${idx}`}
                    onClick={() => setSelectedMilestone(milestone)}
                    className={`shrink-0 w-72 sm:w-80 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-emerald-900/60 ${theme.cardBorder} p-3.5 sm:p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-emerald-950/50 hover:-translate-y-1 cursor-pointer`}
                  >
                    {/* Top Row: Category & Timestamp */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1 font-semibold text-slate-300">
                          {theme.icon}
                          <span>{milestone.categoryLabel}</span>
                        </span>
                        <span className="text-slate-400 text-[10px]">{milestone.timestamp}</span>
                      </div>

                      {/* Actor Info */}
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-emerald-400 p-0.5 shrink-0 shadow-xs">
                          <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-[10px] font-bold text-amber-300">
                            {milestone.actorName
                              .split(" ")
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                        </div>
                        <div className="truncate">
                          <h4 className="text-xs font-bold text-white truncate">
                            {milestone.actorName}
                          </h4>
                          <div className="text-[10px] text-slate-400 flex items-center gap-1">
                            <span>{milestone.actorCity}</span>
                            {milestone.actorRole && (
                              <>
                                <span>·</span>
                                <span className="truncate">{milestone.actorRole}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Description & Project */}
                      <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                        <span className="text-slate-400">{milestone.actionText}</span>{" "}
                        <strong className="text-emerald-300">"{milestone.projectTitle}"</strong>
                      </p>
                    </div>

                    {/* Bottom Row: Highlight Metric & Quick Reaction */}
                    <div className="pt-2.5 mt-2 border-t border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-slate-400">Capaian:</span>
                        <span className="text-xs font-bold text-amber-300">
                          {milestone.highlightMetric}
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleReactMilestone(e, milestone.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                          milestone.userReacted
                            ? "bg-rose-950/80 text-rose-300 border border-rose-600/50"
                            : "bg-slate-800/80 text-slate-300 hover:text-rose-300 border border-slate-700/50"
                        }`}
                        title="Kirim Takbir / Doa Keberkahan"
                      >
                        <Heart
                          className={`w-3 h-3 ${
                            milestone.userReacted ? "fill-rose-400 text-rose-400" : ""
                          }`}
                        />
                        <span>{milestone.reactionsCount}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
              </>
            )}
          </div>
        )}

        {/* 2. GRID / FEED DISPLAY MODE */}
        {viewMode === "grid" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-1">
            {filteredMilestones.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-400 space-y-2">
                <Leaf className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-sm">Tidak ada milestone yang sesuai dengan filter pencarian.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("semua");
                    setSelectedSubCategory("all");
                    setSearchQuery("");
                  }}
                  className="text-xs text-emerald-400 underline font-medium cursor-pointer"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              filteredMilestones.map((milestone) => {
                const theme = getCategoryTheme(milestone.category);
                return (
                  <div
                    key={milestone.id}
                    onClick={() => setSelectedMilestone(milestone)}
                    className={`rounded-2xl bg-slate-900/90 border border-slate-800 ${theme.cardBorder} p-4 flex flex-col justify-between transition-all duration-200 hover:shadow-lg hover:border-emerald-500/50 cursor-pointer`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-slate-300">
                          {theme.icon}
                          <span>{milestone.categoryLabel}</span>
                        </span>
                        <span className="text-[11px] text-slate-400">{milestone.timestamp}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-emerald-400 p-0.5 shrink-0 shadow-xs">
                          <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-xs font-bold text-amber-300">
                            {milestone.actorName
                              .split(" ")
                              .map((n) => n[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                        </div>
                        <div className="truncate">
                          <h4 className="text-sm font-bold text-white truncate">
                            {milestone.actorName}
                          </h4>
                          <div className="text-xs text-slate-400 flex items-center gap-1">
                            <span>{milestone.actorCity}</span>
                            {milestone.actorRole && (
                              <>
                                <span>·</span>
                                <span className="truncate">{milestone.actorRole}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed">
                        <span className="text-slate-400">{milestone.actionText}</span>{" "}
                        <strong className="text-emerald-300">"{milestone.projectTitle}"</strong>
                      </p>

                      {milestone.impactQuote && (
                        <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-emerald-200/90 italic">
                          "{milestone.impactQuote}"
                        </div>
                      )}
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase">Capaian Utama</div>
                        <div className="text-sm font-bold text-amber-300">
                          {milestone.highlightMetric}
                        </div>
                      </div>

                      <button
                        onClick={(e) => handleReactMilestone(e, milestone.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          milestone.userReacted
                            ? "bg-rose-950 text-rose-300 border border-rose-600/50"
                            : "bg-slate-800 text-slate-300 hover:text-rose-300 border border-slate-700"
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            milestone.userReacted ? "fill-rose-400 text-rose-400" : ""
                          }`}
                        />
                        <span>{milestone.reactionsCount} Takbir</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Footer Sub-bar with Live Guidance */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2 border-t border-emerald-900/50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Seluruh milestone diaudit berkala sesuai prinsip Syariah Fiqih Muamalah & Sertifikasi
              Green Coop.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigateToProjects && (
              <button
                onClick={onNavigateToProjects}
                className="text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer underline flex items-center gap-1"
              >
                <span>Lihat Proyek Crowdfunding</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
            {onNavigateToFinance && (
              <button
                onClick={onNavigateToFinance}
                className="text-teal-400 hover:text-teal-300 font-semibold cursor-pointer underline flex items-center gap-1"
              >
                <span>Dana Qardhul Hasan</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
            {onNavigateToAcademy && (
              <button
                onClick={onNavigateToAcademy}
                className="text-indigo-300 hover:text-indigo-200 font-semibold cursor-pointer underline flex items-center gap-1"
              >
                <span>Islamicity Academy</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
            {onNavigateToGreenCoop && (
              <button
                onClick={onNavigateToGreenCoop}
                className="text-amber-400 hover:text-amber-300 font-semibold cursor-pointer underline flex items-center gap-1"
              >
                <span>Sentra Konsorsium Green Coop</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* MODAL 1: Detail Milestone & Doa Keberkahan */}
      {selectedMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-emerald-600/60 shadow-2xl p-6 sm:p-7 text-white space-y-5 animate-in fade-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setSelectedMilestone(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Tutup detail modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-emerald-400 p-0.5 shrink-0 shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-sm font-bold text-amber-300 font-serif">
                  {selectedMilestone.actorName
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
                  {selectedMilestone.categoryLabel}
                </span>
                <h3 className="text-lg font-bold text-white leading-tight">
                  {selectedMilestone.actorName}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedMilestone.actorCity} · {selectedMilestone.actorRole || "Anggota Berdaya"}
                </p>
              </div>
            </div>

            {/* Project Achievement Details */}
            <div className="space-y-3 bg-slate-950/70 rounded-2xl p-4 border border-slate-800">
              <div className="text-xs text-slate-400">Pencapaian Milestone:</div>
              <p className="text-sm font-semibold text-slate-100">
                {selectedMilestone.actionText}{" "}
                <strong className="text-emerald-300">"{selectedMilestone.projectTitle}"</strong>
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                <span className="text-xs text-slate-400">Capaian Dampak:</span>
                <span className="text-sm font-bold text-amber-300">
                  {selectedMilestone.highlightMetric}
                </span>
              </div>
            </div>

            {/* Impact Quote */}
            {selectedMilestone.impactQuote && (
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-200/90 italic leading-relaxed">
                "{selectedMilestone.impactQuote}"
              </div>
            )}

            {/* Verification & Audit Note */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Diverifikasi oleh:{" "}
                <strong className="text-slate-200">{selectedMilestone.verifiedBy}</strong>
              </span>
            </div>

            {/* Action Buttons: React & Share */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={(e) => handleReactMilestone(e, selectedMilestone.id)}
                className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  selectedMilestone.userReacted
                    ? "bg-rose-900/80 text-rose-200 border border-rose-600"
                    : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg"
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${
                    selectedMilestone.userReacted ? "fill-rose-400 text-rose-400" : ""
                  }`}
                />
                <span>
                  {selectedMilestone.userReacted
                    ? "Telah Dikirim Apresiasi"
                    : "Kirim Takbir / Doa Keberkahan"}
                </span>
                <span className="text-xs opacity-80">({selectedMilestone.reactionsCount})</span>
              </button>

              <button
                onClick={() => copyShareText(selectedMilestone)}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                title="Bagikan Teks Milestone"
              >
                {copiedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-amber-300" />
                    <span>Bagikan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Simulasi Tambah Milestone Baru */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-emerald-600/60 shadow-2xl p-6 sm:p-7 text-white space-y-4 animate-in fade-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setIsSubmitModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Tutup form modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Simulasi Real-time Ticker</span>
              </div>
              <h3 className="text-xl font-bold font-serif text-white">
                Laporkan Milestone Berdaya
              </h3>
              <p className="text-xs text-slate-300">
                Pencapaian Anda atau komunitas Anda akan langsung muncul pada ticker berjalan Global
                Impact Wall!
              </p>
            </div>

            <form onSubmit={handleCreateMilestone} className="space-y-3.5 pt-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">
                    Nama Anggota / Inisiator
                  </label>
                  <input
                    type="text"
                    required
                    value={newActorName}
                    onChange={(e) => setNewActorName(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzi"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Kota / Domisili</label>
                  <input
                    type="text"
                    required
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="Contoh: Surabaya, Jawa Timur"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Kategori Milestone</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as MilestoneCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="pendanaan">Investasi Hijau · Pendanaan Startup Hijau</option>
                  <option value="proyek_target">Investasi Hijau · Target 100% Tercapai</option>
                  <option value="eco_audit">Investasi Hijau · Audit Reduksi Karbon</option>
                  <option value="wakaf_mesin">Investasi Hijau · Wakaf Mesin Produktif</option>
                  <option value="qardhul_hasan">Qardhul Hasan · Penyaluran Modal 0% Bunga</option>
                  <option value="umkm_mandiri">Qardhul Hasan · Pelunasan & Naik Kelas</option>
                  <option value="pelatihan_umat">Pelatihan Umat · Vokasi & Academy</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Judul Proyek / Usaha</label>
                <input
                  type="text"
                  required
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  placeholder="Contoh: Budidaya Maggot BSF Mandiri Jamaah"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">
                  Capaian Angka / Dampak (Highlight)
                </label>
                <input
                  type="text"
                  required
                  value={newMetric}
                  onChange={(e) => setNewMetric(e.target.value)}
                  placeholder="Contoh: Rp 15.000.000 atau 100% Tercapai atau 12 Ton CO2"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">
                  Kutipan Doa / Pesan Keberkahan
                </label>
                <textarea
                  rows={2}
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="Kata-kata mutiara atau doa atas keberhasilan proyek..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold shadow-lg transition-all cursor-pointer"
                >
                  🚀 Terbitkan ke Ticker (+50 Poin)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
