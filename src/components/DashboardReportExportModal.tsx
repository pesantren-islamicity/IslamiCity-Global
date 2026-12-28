import React, { useMemo, useState } from "react";
import {
  X,
  FileText,
  Download,
  CheckCircle2,
  Coins,
  Users,
  Leaf,
  ShieldCheck,
  Award,
  Clock,
  Sparkles,
  Filter,
} from "lucide-react";
import jsPDF from "jspdf";
import {
  QardhulHasanApplication,
  CrowdfundProject,
  UserProfile,
  EmpowermentTier,
} from "../types";

interface SeveranceSummary {
  severanceInput: number;
  monthlyExpense: number;
  emergencyFund: number;
  businessFund: number;
  skillFund: number;
  charityFund: number;
  runwayMonths: string;
}

interface DashboardReportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  qardhulHasanApplications: QardhulHasanApplication[];
  crowdfundProjects: CrowdfundProject[];
  userProfile: UserProfile;
  currentTier: EmpowermentTier;
  unlockedBadgesCount: number;
  severanceSummary: SeveranceSummary;
}

export type ReportStatusFilter = "all" | "approved_disbursed" | "in_review";

export interface GenerateDashboardPDFOptions {
  qardhulHasanApplications: QardhulHasanApplication[];
  crowdfundProjects: CrowdfundProject[];
  userProfile: UserProfile;
  currentTier: EmpowermentTier;
  unlockedBadgesCount: number;
  severanceSummary: SeveranceSummary;
  statusFilter?: ReportStatusFilter;
  includeImpactSummary?: boolean;
  includePersonalProfile?: boolean;
  includeQardhulHasan?: boolean;
}

const formatRupiahPDF = (val: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);

export function generateDashboardImpactPDF({
  qardhulHasanApplications,
  crowdfundProjects,
  userProfile,
  currentTier,
  unlockedBadgesCount,
  severanceSummary,
  statusFilter = "all",
  includeImpactSummary = true,
  includePersonalProfile = true,
  includeQardhulHasan = true,
}: GenerateDashboardPDFOptions): string {
  const filteredApplications =
    statusFilter === "approved_disbursed"
      ? qardhulHasanApplications.filter(
          (app) => app.status === "Disetujui" || app.status === "Tersalurkan"
        )
      : statusFilter === "in_review"
      ? qardhulHasanApplications.filter(
          (app) => app.status === "Ditinjau" || app.status === "Verifikasi Fiqih"
        )
      : qardhulHasanApplications;

  const statusCounts = {
    total: qardhulHasanApplications.length,
    tersalurkan: qardhulHasanApplications.filter((a) => a.status === "Tersalurkan").length,
    disetujui: qardhulHasanApplications.filter((a) => a.status === "Disetujui").length,
    verifikasi: qardhulHasanApplications.filter((a) => a.status === "Verifikasi Fiqih").length,
    ditinjau: qardhulHasanApplications.filter((a) => a.status === "Ditinjau").length,
    filteredNominal: filteredApplications.reduce((acc, a) => acc + a.amountRequested, 0),
  };

  const crowdfundSummary = {
    count: crowdfundProjects.length,
    totalRaised: crowdfundProjects.reduce((acc, p) => acc + p.currentAmount, 0),
    totalInvestors: crowdfundProjects.reduce((acc, p) => acc + p.investorsCount, 0),
    fundedCount: crowdfundProjects.filter(
      (p) => p.isFunded || p.currentAmount >= p.targetAmount
    ).length,
  };

  const issueDateStr = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const docRefCode = `IC-PB-${new Date().getFullYear()}-${String(
    qardhulHasanApplications.length
  ).padStart(3, "0")}Q`;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  let y = 14;

  const ensurePageSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 18) {
      doc.addPage();
      y = 16;
    }
  };

  // Top Header Banner (Emerald + Gold)
  doc.setFillColor(6, 78, 59);
  doc.rect(0, 0, pageWidth, 29, "F");
  doc.setFillColor(217, 119, 6);
  doc.rect(0, 29, pageWidth, 1.8, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14.5);
  doc.setTextColor(255, 255, 255);
  doc.text("ISLAMICITY GLOBAL — SOLUSI CERDAS BERDAYA", marginX, 11.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(209, 250, 229);
  doc.text(
    "Laporan Ringkasan Dampak Pemberdayaan Ekonomi Umat & Status Qardhul Hasan",
    marginX,
    18
  );
  doc.text(
    `No. Dokumen: ${docRefCode}  |  Tanggal Terbit: ${issueDateStr}  |  global.islamicity.tv`,
    marginX,
    23.5
  );

  y = 38;

  // Document Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 23, 42);
  doc.text("LAPORAN RINGKASAN DAMPAK PEMBERDAYAAN EKONOMI UMAT", marginX, y);
  y += 5.5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    "Rekapitulasi dampak sosial-ekonomi syariah hijau, capaian anggota, dan status pembiayaan 0% bunga.",
    marginX,
    y
  );
  y += 7;

  // SECTION 1: RINGKASAN DAMPAK PEMBERDAYAAN EKONOMI UMAT
  if (includeImpactSummary) {
    ensurePageSpace(54);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(6, 78, 59);
    doc.text("1. RINGKASAN DAMPAK PEMBERDAYAAN EKONOMI UMAT (EKOSISTEM)", marginX, y);
    y += 4;

    const cardW = (contentWidth - 9) / 4;
    const cardH = 16;
    const summaryCards = [
      {
        label: "DANA QARDHUL HASAN",
        val: "Rp 2,85 M+",
        sub: "100% Bebas Riba Tersalurkan",
        col: [6, 78, 59] as const,
      },
      {
        label: "KORBAN PHK TERBINA",
        val: "1.942 Jiwa",
        sub: "88 Jamaah Usaha Mandiri",
        col: [15, 118, 110] as const,
      },
      {
        label: "PROYEK HIJAU & HALAL",
        val: "430+ Proyek",
        sub: "Sirkular, Organik & Digital",
        col: [77, 124, 15] as const,
      },
      {
        label: "PEMIRSA TV EDUKASI",
        val: "58.400+",
        sub: "Jamaah Belajar Muamalah",
        col: [180, 83, 9] as const,
      },
    ];

    summaryCards.forEach((c, idx) => {
      const cx = marginX + idx * (cardW + 3);
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(cx, y, cardW, cardH, 2, 2, "FD");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6.3);
      doc.setTextColor(100, 116, 139);
      doc.text(c.label, cx + 2.5, y + 4.3);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(c.col[0], c.col[1], c.col[2]);
      doc.text(c.val, cx + 2.5, y + 9.8);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6);
      doc.setTextColor(100, 116, 139);
      doc.text(c.sub, cx + 2.5, y + 13.8);
    });

    y += cardH + 3.5;

    // Crowdfunding & Green Coop Highlight Strip
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(167, 243, 208);
    doc.roundedRect(marginX, y, contentWidth, 9.5, 1.5, 1.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.4);
    doc.setTextColor(6, 78, 59);
    doc.text(
      `Crowdfunding Proyek Hijau Aktif: ${crowdfundSummary.count} Proyek (${crowdfundSummary.fundedCount} Terdanai 100%)  |  Terhimpun: ${formatRupiahPDF(
        crowdfundSummary.totalRaised
      )}  |  Partisipasi: ${crowdfundSummary.totalInvestors} Pemodal Jamaah`,
      marginX + 3,
      y + 6
    );
    y += 12;

    // SDGs Alignment Strip
    doc.setFillColor(255, 251, 235);
    doc.setDrawColor(253, 230, 138);
    doc.roundedRect(marginX, y, contentWidth, 9.5, 1.5, 1.5, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.9);
    doc.setTextColor(146, 64, 14);
    doc.text(
      "Selaras 8 SDGs PBB:  SDG 01 Tanpa Kemiskinan  ·  SDG 04 Edukasi Umat  ·  SDG 07 Energi Bersih  ·  SDG 08 Pekerjaan Layak  ·  SDG 10 Kurangi Kesenjangan  ·  SDG 12 Ekonomi Sirkular  ·  SDG 13 Aksi Iklim  ·  SDG 17 Kemitraan",
      marginX + 3,
      y + 6
    );

    y += 14;
  }

  // SECTION 2: PROFIL PEMBERDAYAAN & RENCANA PESANGON
  if (includePersonalProfile) {
    ensurePageSpace(42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(6, 78, 59);
    doc.text("2. PROFIL PEMBERDAYAAN ANGGOTA & SIMULASI PESANGON 40/30/20/10", marginX, y);
    y += 4;

    const boxH = 31;
    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(16, 185, 129);
    doc.roundedRect(marginX, y, contentWidth, boxH, 2.5, 2.5, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(userProfile.name, marginX + 4, y + 6.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `Peran: ${userProfile.role}  |  Kota: ${userProfile.city}  |  Level ${currentTier.level}: ${currentTier.name} (${userProfile.totalPoints} Poin Berdaya · ${unlockedBadgesCount} Lencana)`,
      marginX + 4,
      y + 11.5
    );

    const subW = (contentWidth - 17) / 4;
    const subY = y + 14.5;
    const allocs = [
      {
        title: "40% DANA DARURAT",
        val: formatRupiahPDF(severanceSummary.emergencyFund),
        sub: `Runway ${severanceSummary.runwayMonths} Bulan`,
      },
      {
        title: "30% MODAL USAHA",
        val: formatRupiahPDF(severanceSummary.businessFund),
        sub: "Usaha Halal / Koperasi",
      },
      {
        title: "20% UPGRADE SKILL",
        val: formatRupiahPDF(severanceSummary.skillFund),
        sub: "Vokasi & Sertifikasi",
      },
      {
        title: "10% INFAQ & WAKAF",
        val: formatRupiahPDF(severanceSummary.charityFund),
        sub: "Pembuka Keberkahan",
      },
    ];

    allocs.forEach((item, idx) => {
      const sx = marginX + 4 + idx * (subW + 3);
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(209, 250, 229);
      doc.roundedRect(sx, subY, subW, 13, 1.5, 1.5, "FD");

      doc.setFont("helvetica", "normal");
      doc.setFontSize(6);
      doc.setTextColor(100, 116, 139);
      doc.text(item.title, sx + 2, subY + 4);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(6, 78, 59);
      doc.text(item.val, sx + 2, subY + 8.3);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(5.8);
      doc.setTextColor(100, 116, 139);
      doc.text(item.sub, sx + 2, subY + 11.6);
    });

    y += boxH + 6.5;
  }

  // SECTION 3: STATUS PENGAJUAN QARDHUL HASAN
  if (includeQardhulHasan) {
    ensurePageSpace(30);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(6, 78, 59);
    const sectionTitle =
      includeImpactSummary && includePersonalProfile
        ? "3. STATUS PENGAJUAN PEMBIAYAAN QARDHUL HASAN (0% BUNGA)"
        : includeImpactSummary || includePersonalProfile
        ? "2. STATUS PENGAJUAN PEMBIAYAAN QARDHUL HASAN (0% BUNGA)"
        : "1. STATUS PENGAJUAN PEMBIAYAAN QARDHUL HASAN (0% BUNGA)";
    doc.text(sectionTitle, marginX, y);
    y += 4;

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(marginX, y, contentWidth, 10.5, 1.5, 1.5, "FD");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(
      `Total Pengajuan: ${statusCounts.total}  |  Tersalurkan: ${statusCounts.tersalurkan}  |  Disetujui: ${statusCounts.disetujui}  |  Verifikasi Fiqih: ${statusCounts.verifikasi}  |  Ditinjau: ${statusCounts.ditinjau}`,
      marginX + 3,
      y + 4.3
    );
    doc.setFont("helvetica", "bold");
    doc.setTextColor(6, 78, 59);
    doc.text(
      `Total Nilai Pengajuan Ditampilkan (${filteredApplications.length} data): ${formatRupiahPDF(
        statusCounts.filteredNominal
      )}`,
      marginX + 3,
      y + 8.5
    );
    y += 13.5;

    const drawTableHeader = () => {
      doc.setFillColor(15, 23, 42);
      doc.rect(marginX, y, contentWidth, 7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      doc.text("ID & TGL", marginX + 2, y + 4.7);
      doc.text("PEMOHON & LATAR BELAKANG", marginX + 26, y + 4.7);
      doc.text("RENCANA USAHA", marginX + 80, y + 4.7);
      doc.text("NOMINAL & TENOR", marginX + 134, y + 4.7);
      doc.text("STATUS", marginX + 163, y + 4.7);
      y += 7;
    };

    if (filteredApplications.length === 0) {
      doc.setFillColor(248, 250, 252);
      doc.roundedRect(marginX, y, contentWidth, 14, 1.5, 1.5, "FD");
      doc.setFont("helvetica", "italic");
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(
        "Tidak ada data pengajuan Qardhul Hasan untuk filter status yang dipilih.",
        marginX + 4,
        y + 8.5
      );
      y += 18;
    } else {
      drawTableHeader();

      filteredApplications.forEach((app, idx) => {
        const planLines = doc.splitTextToSize(app.businessPlanTitle, 50);
        const companyLines = doc.splitTextToSize(app.formerCompany || "-", 50);
        const lineCount = Math.max(planLines.length, companyLines.length, 2);
        const rowH = Math.max(12.5, lineCount * 3.8 + 5);

        if (y + rowH > pageHeight - 24) {
          doc.addPage();
          y = 16;
          drawTableHeader();
        }

        if (idx % 2 === 1) {
          doc.setFillColor(248, 250, 252);
          doc.rect(marginX, y, contentWidth, rowH, "F");
        }
        doc.setDrawColor(226, 232, 240);
        doc.line(marginX, y + rowH, pageWidth - marginX, y + rowH);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.setTextColor(15, 23, 42);
        doc.text(app.id, marginX + 2, y + 4.5);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.2);
        doc.setTextColor(100, 116, 139);
        doc.text(app.submittedAt, marginX + 2, y + 8.5);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.2);
        doc.setTextColor(15, 23, 42);
        doc.text(app.name, marginX + 26, y + 4.5);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.2);
        doc.setTextColor(100, 116, 139);
        doc.text(companyLines.slice(0, 2), marginX + 26, y + 8.2);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.8);
        doc.setTextColor(6, 78, 59);
        doc.text(planLines.slice(0, 2), marginX + 80, y + 4.5);
        if (app.isGreenCertified) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(5.8);
          doc.setTextColor(77, 124, 15);
          doc.text("[Tersertifikasi Hijau]", marginX + 80, y + rowH - 2);
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7);
        doc.setTextColor(15, 23, 42);
        doc.text(formatRupiahPDF(app.amountRequested), marginX + 134, y + 4.5);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.2);
        doc.setTextColor(100, 116, 139);
        doc.text(`${app.repaymentPeriodMonths} bln · 0% Bunga`, marginX + 134, y + 8.5);

        let badgeBg: [number, number, number] = [226, 232, 240];
        let badgeFg: [number, number, number] = [51, 65, 85];
        if (app.status === "Tersalurkan") {
          badgeBg = [209, 250, 229];
          badgeFg = [6, 95, 70];
        } else if (app.status === "Disetujui") {
          badgeBg = [204, 251, 241];
          badgeFg = [15, 118, 110];
        } else if (app.status === "Verifikasi Fiqih") {
          badgeBg = [254, 243, 199];
          badgeFg = [146, 64, 14];
        } else {
          badgeBg = [219, 234, 254];
          badgeFg = [30, 64, 175];
        }

        doc.setFillColor(badgeBg[0], badgeBg[1], badgeBg[2]);
        doc.roundedRect(marginX + 162, y + 2.2, 20, 5.5, 1, 1, "F");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6);
        doc.setTextColor(badgeFg[0], badgeFg[1], badgeFg[2]);
        doc.text(app.status.toUpperCase(), marginX + 163.5, y + 6);

        y += rowH;
      });
      y += 6;
    }
  }

  // FOOTER / PENGESAHAN
  ensurePageSpace(32);
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(marginX, y, contentWidth, 25, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(15, 23, 42);
  doc.text("PENGESAHAN BAITUL MAAL & DEWAN PENGAWAS SYARIAH ISLAMICITY", marginX + 4, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.setTextColor(71, 85, 105);
  doc.text(
    "1. Pembiayaan Qardhul Hasan bersifat 100% tanpa bunga/riba (0%) dan diprioritaskan bagi korban PHK & UMKM hijau.",
    marginX + 4,
    y + 11.5
  );
  doc.text(
    `2. Laporan ini dihasilkan langsung dari Dashboard IslamiCity Global pada ${issueDateStr} (Ref: ${docRefCode}).`,
    marginX + 4,
    y + 16.5
  );
  doc.text(
    "3. Kepatuhan Syariah diaudit oleh Komite Fiqih Muamalah & Lembaga Nazhir Wakaf Produktif.",
    marginX + 4,
    y + 21.5
  );

  // Page Numbers
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `IslamiCity Global • Laporan Dampak Ekonomi Umat (${docRefCode})`,
      marginX,
      pageHeight - 7
    );
    doc.text(
      `Halaman ${i} dari ${pageCount}`,
      pageWidth - marginX - 22,
      pageHeight - 7
    );
  }

  const filename = `Laporan_Dampak_Ekonomi_Umat_${new Date()
    .toISOString()
    .slice(0, 10)}.pdf`;
  doc.save(filename);
  return filename;
}

type StatusFilter = ReportStatusFilter;

export const DashboardReportExportModal: React.FC<DashboardReportExportModalProps> = ({
  isOpen,
  onClose,
  qardhulHasanApplications,
  crowdfundProjects,
  userProfile,
  currentTier,
  unlockedBadgesCount,
  severanceSummary,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [includeImpactSummary, setIncludeImpactSummary] = useState<boolean>(true);
  const [includePersonalProfile, setIncludePersonalProfile] = useState<boolean>(true);
  const [includeQardhulHasan, setIncludeQardhulHasan] = useState<boolean>(true);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportSuccessMsg, setExportSuccessMsg] = useState<string | null>(null);

  const filteredApplications = useMemo(() => {
    if (statusFilter === "approved_disbursed") {
      return qardhulHasanApplications.filter(
        (app) => app.status === "Disetujui" || app.status === "Tersalurkan"
      );
    }
    if (statusFilter === "in_review") {
      return qardhulHasanApplications.filter(
        (app) => app.status === "Ditinjau" || app.status === "Verifikasi Fiqih"
      );
    }
    return qardhulHasanApplications;
  }, [qardhulHasanApplications, statusFilter]);

  const statusCounts = useMemo(() => {
    return {
      total: qardhulHasanApplications.length,
      tersalurkan: qardhulHasanApplications.filter((a) => a.status === "Tersalurkan").length,
      disetujui: qardhulHasanApplications.filter((a) => a.status === "Disetujui").length,
      verifikasi: qardhulHasanApplications.filter((a) => a.status === "Verifikasi Fiqih").length,
      ditinjau: qardhulHasanApplications.filter((a) => a.status === "Ditinjau").length,
      totalNominal: qardhulHasanApplications.reduce((acc, a) => acc + a.amountRequested, 0),
      filteredNominal: filteredApplications.reduce((acc, a) => acc + a.amountRequested, 0),
    };
  }, [qardhulHasanApplications, filteredApplications]);

  const crowdfundSummary = useMemo(() => {
    const totalRaised = crowdfundProjects.reduce((acc, p) => acc + p.currentAmount, 0);
    const totalInvestors = crowdfundProjects.reduce((acc, p) => acc + p.investorsCount, 0);
    const fundedCount = crowdfundProjects.filter((p) => p.isFunded || p.currentAmount >= p.targetAmount).length;
    return {
      count: crowdfundProjects.length,
      totalRaised,
      totalInvestors,
      fundedCount,
    };
  }, [crowdfundProjects]);

  if (!isOpen) return null;

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);

  const issueDateStr = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const docRefCode = `IC-PB-${new Date().getFullYear()}-${String(
    qardhulHasanApplications.length
  ).padStart(3, "0")}Q`;

  const canExport = includeImpactSummary || includePersonalProfile || includeQardhulHasan;

  const handleExportPDF = () => {
    if (!canExport) return;
    setIsExporting(true);

    try {
      const filename = generateDashboardImpactPDF({
        qardhulHasanApplications,
        crowdfundProjects,
        userProfile,
        currentTier,
        unlockedBadgesCount,
        severanceSummary,
        statusFilter,
        includeImpactSummary,
        includePersonalProfile,
        includeQardhulHasan,
      });

      setExportSuccessMsg(`Laporan PDF berhasil diunduh: ${filename}`);
      setTimeout(() => setExportSuccessMsg(null), 4500);
    } catch (error) {
      console.error("Failed to generate Dashboard PDF report:", error);
    } finally {
      setIsExporting(false);
    }
  };

  const getStatusClasses = (status: QardhulHasanApplication["status"]) => {
    switch (status) {
      case "Tersalurkan":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Disetujui":
        return "bg-teal-100 text-teal-800 border-teal-200";
      case "Verifikasi Fiqih":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Ditinjau":
        return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white p-5 sm:p-6 border-b border-emerald-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-white">
                Ekspor Laporan Pemberdayaan & Qardhul Hasan (PDF)
              </h3>
              <p className="text-xs text-emerald-200/90">
                Unduh ringkasan dampak pemberdayaan umat dan daftar status pengajuan modal 0% bunga
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
            aria-label="Tutup modal ekspor laporan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {exportSuccessMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{exportSuccessMsg}</span>
            </div>
          )}

          {/* Section Toggles */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Komponen yang Disertakan dalam PDF
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-emerald-400 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includeImpactSummary}
                  onChange={(e) => setIncludeImpactSummary(e.target.checked)}
                  className="mt-0.5 accent-emerald-600 w-4 h-4 cursor-pointer"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-900">Dampak Pemberdayaan</div>
                  <div className="text-slate-500 text-[11px]">
                    KPI Nasional & Proyek Hijau
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-emerald-400 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includeQardhulHasan}
                  onChange={(e) => setIncludeQardhulHasan(e.target.checked)}
                  className="mt-0.5 accent-emerald-600 w-4 h-4 cursor-pointer"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-900">Status Qardhul Hasan</div>
                  <div className="text-slate-500 text-[11px]">
                    {qardhulHasanApplications.length} Pengajuan 0% Bunga
                  </div>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:border-emerald-400 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={includePersonalProfile}
                  onChange={(e) => setIncludePersonalProfile(e.target.checked)}
                  className="mt-0.5 accent-emerald-600 w-4 h-4 cursor-pointer"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-900">Profil & Pesangon</div>
                  <div className="text-slate-500 text-[11px]">
                    Level {currentTier.level} · Alokasi 40/30/20/10
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Snapshot Summary Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/80">
              <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-800">
                <span>Dana Tersalurkan</span>
                <Coins className="w-3.5 h-3.5 text-emerald-700" />
              </div>
              <div className="text-base font-bold text-emerald-950 mt-1">Rp 2,85 M+</div>
              <div className="text-[10px] text-emerald-700">100% Bebas Riba</div>
            </div>

            <div className="p-3 rounded-2xl bg-teal-50/80 border border-teal-200/80">
              <div className="flex items-center justify-between text-[11px] font-semibold text-teal-800">
                <span>Korban PHK Terbina</span>
                <Users className="w-3.5 h-3.5 text-teal-700" />
              </div>
              <div className="text-base font-bold text-teal-950 mt-1">1.942 Jiwa</div>
              <div className="text-[10px] text-teal-700">88 Jamaah Usaha</div>
            </div>

            <div className="p-3 rounded-2xl bg-lime-50/80 border border-lime-200/80">
              <div className="flex items-center justify-between text-[11px] font-semibold text-lime-800">
                <span>Proyek Hijau</span>
                <Leaf className="w-3.5 h-3.5 text-lime-700" />
              </div>
              <div className="text-base font-bold text-lime-950 mt-1">430+ Proyek</div>
              <div className="text-[10px] text-lime-700">Sirkular & Halal</div>
            </div>

            <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80">
              <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800">
                <span>Pengajuan Aktif</span>
                <Award className="w-3.5 h-3.5 text-amber-700" />
              </div>
              <div className="text-base font-bold text-amber-950 mt-1">
                {statusCounts.total} Berkas
              </div>
              <div className="text-[10px] text-amber-700">
                {formatRupiah(statusCounts.totalNominal)}
              </div>
            </div>
          </div>

          {/* Qardhul Hasan Filter & Preview List */}
          {includeQardhulHasan && (
            <div className="space-y-3 border border-slate-200 rounded-2xl p-4 bg-slate-50/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Pratinjau Status Pengajuan Qardhul Hasan
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Tersalurkan: {statusCounts.tersalurkan} · Disetujui: {statusCounts.disetujui} ·
                    Verifikasi Fiqih: {statusCounts.verifikasi} · Ditinjau:{" "}
                    {statusCounts.ditinjau}
                  </p>
                </div>

                {/* Filter Status Buttons */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 self-start sm:self-auto">
                  <Filter className="w-3 h-3 text-slate-400 ml-1.5 mr-0.5" />
                  {[
                    { id: "all" as const, label: "Semua" },
                    { id: "approved_disbursed" as const, label: "Disetujui / Cair" },
                    { id: "in_review" as const, label: "Proses Verifikasi" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStatusFilter(opt.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        statusFilter === opt.id
                          ? "bg-emerald-700 text-white shadow-2xs"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {filteredApplications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-slate-500">
                    Tidak ada pengajuan Qardhul Hasan pada filter status ini.
                  </div>
                ) : (
                  filteredApplications.map((app) => (
                    <div
                      key={app.id}
                      className="p-3 rounded-xl bg-white border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-mono font-bold text-slate-700">{app.id}</span>
                          <span>·</span>
                          <span>{app.submittedAt}</span>
                          {app.isGreenCertified && (
                            <>
                              <span>·</span>
                              <span className="text-emerald-700 font-semibold">Green Certified</span>
                            </>
                          )}
                        </div>
                        <div className="font-bold text-slate-900 truncate">
                          {app.name} — {app.businessPlanTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {app.formerCompany}
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1 shrink-0">
                        <span className="font-bold text-emerald-900">
                          {formatRupiah(app.amountRequested)}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${getStatusClasses(
                            app.status
                          )}`}
                        >
                          {app.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Verification Note */}
          <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 px-3.5 py-2.5 rounded-xl border border-slate-200/80">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Dokumen PDF menyertakan nomor registrasi audit ({docRefCode}), stempel verifikasi
              Syariah Baitul Maal, dan penomoran halaman otomatis.
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Format: Dokumen Resmi A4 (.PDF)</span>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              disabled={!canExport || isExporting}
              onClick={handleExportPDF}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>{isExporting ? "Menyusun PDF..." : "Unduh Laporan PDF"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
