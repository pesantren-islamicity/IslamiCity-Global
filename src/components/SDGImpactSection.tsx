import React, { useState } from "react";
import {
  Globe2,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Coins,
  Briefcase,
  GraduationCap,
  Sun,
  Recycle,
  Leaf,
  Scale,
  Handshake,
} from "lucide-react";
import { ActiveTab, QardhulHasanApplication, CrowdfundProject } from "../types";

interface SDGImpactSectionProps {
  setActiveTab: (tab: ActiveTab) => void;
  qardhulHasanApplications: QardhulHasanApplication[];
  crowdfundProjects: CrowdfundProject[];
}

type SDGFilterGroup = "semua" | "ekonomi_phk" | "lingkungan_hijau" | "edukasi_kemitraan";

interface SDGGoalItem {
  number: string;
  title: string;
  shortTitle: string;
  group: Exclude<SDGFilterGroup, "semua">;
  maqashidPillar: string;
  badgeBgClass: string;
  badgeTextClass: string;
  progressBarClass: string;
  metricValue: string;
  metricSub: string;
  achievementPct: number;
  programSummary: string;
  islamicityPrograms: string[];
  actionLabel: string;
  onActionType: "tab" | "scroll";
  target: ActiveTab | string;
  icon: React.FC<{ className?: string }>;
}

export const SDGImpactSection: React.FC<SDGImpactSectionProps> = ({
  setActiveTab,
  qardhulHasanApplications,
  crowdfundProjects,
}) => {
  const [filterGroup, setFilterGroup] = useState<SDGFilterGroup>("semua");
  const [selectedSdgNumber, setSelectedSdgNumber] = useState<string>("08");

  const greenCertifiedCount = qardhulHasanApplications.filter((a) => a.isGreenCertified).length;
  const activeCrowdfundCount = crowdfundProjects.length;

  const sdgGoals: SDGGoalItem[] = [
    {
      number: "01",
      title: "Tanpa Kemiskinan (No Poverty)",
      shortTitle: "Tanpa Kemiskinan",
      group: "ekonomi_phk",
      maqashidPillar: "Hifzh al-Nafs & al-Mal (Menjaga Jiwa & Harta)",
      badgeBgClass: "bg-[#E5243B]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#E5243B]",
      metricValue: "Rp 2,85 M+",
      metricSub: `${qardhulHasanApplications.length} pengajuan Qardhul Hasan 0% bunga`,
      achievementPct: 88,
      programSummary:
        "Memutus jerat rentenir dan pinjol pasca-PHK melalui penyaluran modal bergulir Qardhul Hasan tanpa agunan serta pemberdayaan zakat produktif.",
      islamicityPrograms: [
        "Dana Qardhul Hasan 0% Riba & Sedekah Subuh Otomatis",
        "QRIS Zakat, Infaq & Wakaf Produktif Baitul Maal",
        "Hotline Krisis PHK 24/7 & Simulator Dana Darurat 40/30/20/10",
      ],
      actionLabel: "Buka Permodalan Syariah",
      onActionType: "tab",
      target: "syariah-finance",
      icon: Coins,
    },
    {
      number: "08",
      title: "Pekerjaan Layak & Pertumbuhan Ekonomi",
      shortTitle: "Pekerjaan Layak",
      group: "ekonomi_phk",
      maqashidPillar: "Kemandirian Nafkah Halal & Berkah",
      badgeBgClass: "bg-[#A21942]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#A21942]",
      metricValue: "1.942 Jiwa",
      metricSub: "Korban PHK terbina di 88 Jamaah Usaha",
      achievementPct: 84,
      programSummary:
        "Mencetak lapangan kerja halal baru dan wirausaha mandiri bagi pekerja terdampak PHK lewat pendampingan AI 30 hari, bursa kerja, dan barter skill.",
      islamicityPrograms: [
        "AI Konsultan Panduan 30 Hari Bangkit Pasca-PHK",
        "Bursa Kerja Halal & Skill Barter Muamalah",
        "Crowdfunding Usaha Produktif Akad Mudharabah",
      ],
      actionLabel: "Jelajahi Bursa & Barter",
      onActionType: "tab",
      target: "muamalah-jobs",
      icon: Briefcase,
    },
    {
      number: "04",
      title: "Pendidikan Berkualitas (Quality Education)",
      shortTitle: "Edukasi Umat",
      group: "edukasi_kemitraan",
      maqashidPillar: "Hifzh al-'Aql (Penguatan Akal & Literasi)",
      badgeBgClass: "bg-[#C5192D]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#C5192D]",
      metricValue: "58.400+",
      metricSub: "Pemirsa edukasi & kaderisasi RT/RW Berdaya",
      achievementPct: 79,
      programSummary:
        "Meningkatkan literasi ekonomi syariah, keterampilan teknis ramah lingkungan, dan tata kelola Baitul Maal wilayah secara gratis dan inklusif.",
      islamicityPrograms: [
        "Islamicity Academy: Kaderisasi RT/RW Baldatun Thoyyibatun",
        "Islamicity TV Kajian Fiqih Muamalah & Vokasi",
        "Workshop Teknis Konversi Motor Listrik & Urban Farming",
      ],
      actionLabel: "Masuk Islamicity Academy",
      onActionType: "tab",
      target: "academy",
      icon: GraduationCap,
    },
    {
      number: "07",
      title: "Energi Bersih & Terjangkau",
      shortTitle: "Energi Bersih",
      group: "lingkungan_hijau",
      maqashidPillar: "Amanah Khalifah fil Ardh",
      badgeBgClass: "bg-[#FCC30B]",
      badgeTextClass: "text-slate-950",
      progressBarClass: "bg-[#FCC30B]",
      metricValue: "42% Hemat",
      metricSub: "PLTS Surya Komunal, Solar Cart & Motor Listrik",
      achievementPct: 76,
      programSummary:
        "Mengurangi ketergantungan UMKM terhadap bahan bakar fosil melalui wakaf panel surya masjid, solar dryer kopi, dan armada listrik kargo dhuafa.",
      islamicityPrograms: [
        "Wakaf Produktif Instalasi PLTS Surya & Pompa Air",
        "Armada Gerobak Kopi Solar Cart & Motor Listrik",
        "Solar Dryer Dome Pengering Hasil Tani Jamaah",
      ],
      actionLabel: "Lihat Koperasi Hijau",
      onActionType: "tab",
      target: "green-coop",
      icon: Sun,
    },
    {
      number: "12",
      title: "Konsumsi & Produksi Bertanggung Jawab",
      shortTitle: "Ekonomi Sirkular",
      group: "lingkungan_hijau",
      maqashidPillar: "Anti-Israf (Bebas Mubazir & Zero-Waste)",
      badgeBgClass: "bg-[#BF8B2E]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#BF8B2E]",
      metricValue: "620 kg/hari",
      metricSub: "Sampah organik diolah jadi pakan & kompos",
      achievementPct: 91,
      programSummary:
        "Menerapkan prinsip ekonomi sirkular agar limbah pasar dan rumah tangga diolah kembali menjadi sumber ekonomi bernilai tinggi tanpa merusak alam.",
      islamicityPrograms: [
        "Blueprint Budidaya Maggot BSF & Kasgot Organik",
        "Pengadaan Kemasan Biodegradable Daun Singkong",
        "Sentra Jamur Tiram Zero-Waste & Bank Sampah",
      ],
      actionLabel: "Lihat Social Impact Tracker",
      onActionType: "scroll",
      target: "social-impact-tracker-section",
      icon: Recycle,
    },
    {
      number: "13",
      title: "Penanganan Perubahan Iklim",
      shortTitle: "Aksi Iklim",
      group: "lingkungan_hijau",
      maqashidPillar: "Hifzh al-Bi'ah (Penjagaan Kelestarian Alam)",
      badgeBgClass: "bg-[#3F7E44]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#3F7E44]",
      metricValue: "182,4 Ton",
      metricSub: `Emisi CO2 dicegah · ${greenCertifiedCount} Qardh tersertifikasi hijau`,
      achievementPct: 86,
      programSummary:
        "Memastikan setiap proyek koperasi hijau mengukur dan melaporkan reduksi emisi CO2 serta ekuivalen serapan pohon secara transparan.",
      islamicityPrograms: [
        "Audit Reduksi CO2 & Ekuivalen Pohon Social Impact Tracker",
        "Ekspor Sertifikat ESG Syariah (PDF & CSV)",
        "Prioritas Pembiayaan Usaha Mikro Tersertifikasi Hijau",
      ],
      actionLabel: "Buka Audit CO2 & Dampak",
      onActionType: "scroll",
      target: "social-impact-tracker-section",
      icon: Leaf,
    },
    {
      number: "10",
      title: "Berkurangnya Kesenjangan",
      shortTitle: "Kurangi Kesenjangan",
      group: "ekonomi_phk",
      maqashidPillar: "Ta'awun & Pemerataan Ekonomi Umat",
      badgeBgClass: "bg-[#DD1367]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#DD1367]",
      metricValue: "Hemat 35%",
      metricSub: "Biaya bahan baku lewat Konsorsium B2B Jamaah",
      achievementPct: 82,
      programSummary:
        "Memberi UMKM mikro kekuatan tawar kolektif layaknya korporasi melalui konsorsium pengadaan bersama dan akses aset wakaf produktif.",
      islamicityPrograms: [
        "Konsorsium Group-Buying Bahan Baku B2B Jamaah",
        "Akses Mesin Produksi via Gerbang Wakaf Produktif",
        "Peta Sebaran Dampak Merata Lintas Provinsi",
      ],
      actionLabel: "Gabung Konsorsium B2B",
      onActionType: "tab",
      target: "green-coop",
      icon: Scale,
    },
    {
      number: "17",
      title: "Kemitraan untuk Mencapai Tujuan",
      shortTitle: "Kemitraan Umat",
      group: "edukasi_kemitraan",
      maqashidPillar: "Ukhuwah Islamiyah & Sinergi Berjamaah",
      badgeBgClass: "bg-[#19486A]",
      badgeTextClass: "text-white",
      progressBarClass: "bg-[#19486A]",
      metricValue: "430+ Proyek",
      metricSub: `${activeCrowdfundCount} proyek crowdfunding & mitra masjid aktif`,
      achievementPct: 94,
      programSummary:
        "Menggerakkan kolaborasi muzakki, wakif, pesantren, BMT, dan komunitas alumni untuk mempercepat pemulihan ekonomi umat yang berdaulat.",
      islamicityPrograms: [
        "Global Impact Wall Real-Time Pencapaian Komunitas",
        "Sindikasi Crowdfunding Berjamaah & Sedekah Instan",
        "Kemitraan Masjid, Pesantren & Pengurus RT/RW",
      ],
      actionLabel: "Lihat Proyek Crowdfunding",
      onActionType: "scroll",
      target: "crowdfund-projects-section",
      icon: Handshake,
    },
  ];

  const filteredGoals =
    filterGroup === "semua"
      ? sdgGoals
      : sdgGoals.filter((g) => g.group === filterGroup);

  const activeGoal =
    sdgGoals.find((g) => g.number === selectedSdgNumber) || filteredGoals[0] || sdgGoals[0];

  const overallAlignmentPct = Math.round(
    sdgGoals.reduce((acc, item) => acc + item.achievementPct, 0) / sdgGoals.length
  );

  const handleGoalAction = (goal: SDGGoalItem) => {
    if (goal.onActionType === "tab") {
      setActiveTab(goal.target as ActiveTab);
    } else {
      const el = document.getElementById(goal.target as string);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="sdgs-alignment-section"
      className="bg-white rounded-3xl p-5 sm:p-7 border border-emerald-200/90 shadow-sm space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <Globe2 className="w-4 h-4 text-emerald-600" />
            <span>Penyelarasan SDGs PBB & Maqashid Syariah</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif">
            Badge & Indikator SDGs Ekonomi Syariah Hijau
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Setiap program pemberdayaan korban PHK dan koperasi hijau di IslamiCity Global dipetakan
            terhadap <strong>8 Tujuan Pembangunan Berkelanjutan (SDGs)</strong> yang terukur.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-4 py-2.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center gap-3">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-800">
                Skor Keselarasan SDGs
              </div>
              <div className="text-xl font-black text-emerald-950">{overallAlignmentPct}%</div>
            </div>
            <div className="h-8 w-px bg-emerald-200" />
            <div className="text-xs text-emerald-900 font-semibold">
              8 Target Aktif
              <div className="text-[10px] font-normal text-emerald-700">Audit Syariah & ESG</div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
          role="group"
          aria-label="Filter indikator SDGs"
        >
          {[
            { id: "semua" as const, label: `Semua SDGs (${sdgGoals.length})` },
            { id: "ekonomi_phk" as const, label: "Ekonomi & Solusi PHK (3)" },
            { id: "lingkungan_hijau" as const, label: "Ekonomi Hijau & Iklim (3)" },
            { id: "edukasi_kemitraan" as const, label: "Edukasi & Kemitraan (2)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilterGroup(tab.id);
                const firstMatch =
                  tab.id === "semua"
                    ? sdgGoals[0]
                    : sdgGoals.find((g) => g.group === tab.id);
                if (firstMatch) setSelectedSdgNumber(firstMatch.number);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filterGroup === tab.id
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500">
          Klik kartu SDG untuk melihat indikator & program terkait
        </span>
      </div>

      {/* Main Content: Grid of SDG Badges + Selected Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* SDG Badges Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredGoals.map((goal) => {
            const Icon = goal.icon;
            const isSelected = activeGoal.number === goal.number;
            return (
              <button
                key={goal.number}
                type="button"
                onClick={() => setSelectedSdgNumber(goal.number)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm"
                    : "bg-slate-50/70 border-slate-200/90 hover:border-emerald-400/70"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Official UN SDG Square Badge Emblem */}
                  <div
                    className={`w-12 h-12 rounded-xl ${goal.badgeBgClass} ${goal.badgeTextClass} flex flex-col items-center justify-center shrink-0 shadow-xs font-extrabold`}
                  >
                    <span className="text-[9px] uppercase tracking-wider opacity-90 leading-none">
                      SDG
                    </span>
                    <span className="text-lg leading-tight">{goal.number}</span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {goal.shortTitle}
                      </span>
                      <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    </div>
                    <div className="text-base font-extrabold text-emerald-900">
                      {goal.metricValue}
                    </div>
                    <p className="text-[11px] text-slate-600 line-clamp-1">{goal.metricSub}</p>
                  </div>
                </div>

                {/* Progress Indicator Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="truncate">{goal.maqashidPillar.split("(")[0].trim()}</span>
                    <span className="font-bold text-slate-700">{goal.achievementPct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${goal.progressBarClass}`}
                      style={{ width: `${goal.achievementPct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected SDG Spotlight & Program Action Panel */}
        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-5 sm:p-6 border border-emerald-700/60 shadow-lg space-y-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-14 h-14 rounded-2xl ${activeGoal.badgeBgClass} ${activeGoal.badgeTextClass} flex flex-col items-center justify-center shrink-0 shadow-md font-extrabold`}
            >
              <span className="text-[10px] uppercase tracking-wider opacity-90 leading-none">
                SDG
              </span>
              <span className="text-2xl leading-tight">{activeGoal.number}</span>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
                {activeGoal.maqashidPillar}
              </div>
              <h3 className="text-lg font-bold font-serif text-white leading-snug">
                {activeGoal.title}
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            {activeGoal.programSummary}
          </p>

          {/* Indicator Metrics Highlight */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-emerald-800/70 flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">
                Capaian Indikator Terukur
              </div>
              <div className="text-lg font-extrabold text-amber-300">{activeGoal.metricValue}</div>
              <div className="text-[11px] text-slate-300">{activeGoal.metricSub}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Target Kuartal</div>
              <div className="text-lg font-black text-emerald-300">
                {activeGoal.achievementPct}%
              </div>
            </div>
          </div>

          {/* Real Programs List */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
              Implementasi Nyata di IslamiCity Global:
            </div>
            <ul className="space-y-1.5">
              {activeGoal.islamicityPrograms.map((prog, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{prog}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3 border-t border-emerald-800/60">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300/90">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Terverifikasi Syariah & ESG</span>
            </span>

            <button
              type="button"
              onClick={() => handleGoalAction(activeGoal)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <span>{activeGoal.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
