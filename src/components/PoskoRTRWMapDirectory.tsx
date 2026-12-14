import React, { useMemo, useState } from "react";
import {
  MapPin,
  Search,
  Users,
  ShieldCheck,
  Phone,
  Clock,
  PlusCircle,
  Copy,
  Check,
  Building2,
  Leaf,
  Navigation,
  GraduationCap,
  X,
  Compass,
  Award,
} from "lucide-react";

export type PoskoStatus = "Aktif Mandiri" | "Siaga Layanan PHK" | "Rintisan Baru";
export type PoskoRegion =
  | "Jabodetabek"
  | "Jawa Barat & Tengah"
  | "Jawa Timur"
  | "Sumatera"
  | "Kalimantan & Sulawesi";

export interface PoskoRTRWItem {
  id: string;
  rtRwLabel: string;
  poskoName: string;
  baseLocation: string;
  city: string;
  province: string;
  region: PoskoRegion;
  address: string;
  latitude: number;
  longitude: number;
  status: PoskoStatus;
  ibtScore: number;
  coordinatorName: string;
  phoneWa: string;
  openHours: string;
  familiesCount: number;
  qardhFundAmount: number;
  services: string[];
  greenProgram: string;
}

const INITIAL_POSKO_LIST: PoskoRTRWItem[] = [
  {
    id: "POSKO-JKS-05",
    rtRwLabel: "RT 05 / RW 03",
    poskoName: "Posko Berdaya Masjid Al-Muttaqin",
    baseLocation: "Kompleks Masjid Jami Al-Muttaqin",
    city: "Jakarta Selatan",
    province: "DKI Jakarta",
    region: "Jabodetabek",
    address: "Jl. Jagakarsa Raya No. 42, Jagakarsa, Jakarta Selatan",
    latitude: -6.3324,
    longitude: 106.8194,
    status: "Aktif Mandiri",
    ibtScore: 91,
    coordinatorName: "Ust. H. Ahmad Sulaiman",
    phoneWa: "0812-8840-1122",
    openHours: "08.00 – 20.00 WIB",
    familiesCount: 48,
    qardhFundAmount: 85000000,
    services: ["Klinik Korban PHK", "Baitul Maal RT", "Bank Sampah Berkah"],
    greenProgram: "Kebun Sayur Hidroponik & Pengolahan Jelantah",
  },
  {
    id: "POSKO-BKS-02",
    rtRwLabel: "RT 02 / RW 11",
    poskoName: "Posko Kader Al-Falah Jatiasih",
    baseLocation: "Sekretariat RW 11 / Pesantren Al-Falah",
    city: "Bekasi",
    province: "Jawa Barat",
    region: "Jabodetabek",
    address: "Jl. Wibawa Mukti II No. 18, Jatiasih, Kota Bekasi",
    latitude: -6.2921,
    longitude: 106.9562,
    status: "Siaga Layanan PHK",
    ibtScore: 86,
    coordinatorName: "Ir. Hendro Wibowo",
    phoneWa: "0813-9921-4455",
    openHours: "08.30 – 21.00 WIB",
    familiesCount: 39,
    qardhFundAmount: 62000000,
    services: ["Pendataan PHK Cepat", "Barter Keahlian", "Koperasi Pangan"],
    greenProgram: "Biokonversi Maggot BSF 120 kg/hari",
  },
  {
    id: "POSKO-DPK-03",
    rtRwLabel: "RT 03 / RW 08",
    poskoName: "Posko Kampung Hijau Sukmajaya",
    baseLocation: "Balai Warga RW 08 Sukmajaya",
    city: "Depok",
    province: "Jawa Barat",
    region: "Jabodetabek",
    address: "Jl. Tole Iskandar Blok C2, Sukmajaya, Kota Depok",
    latitude: -6.3982,
    longitude: 106.8421,
    status: "Aktif Mandiri",
    ibtScore: 89,
    coordinatorName: "Ibu Hj. Nuraini Rahmah",
    phoneWa: "0856-7712-3390",
    openHours: "08.00 – 17.30 WIB",
    familiesCount: 34,
    qardhFundAmount: 54000000,
    services: ["Lumbung Pangan RT", "Qardhul Hasan Mikro", "Urban Farming"],
    greenProgram: "Instalasi Aquaponik Atap Balai Warga",
  },
  {
    id: "POSKO-BDG-07",
    rtRwLabel: "RT 07 / RW 04",
    poskoName: "Bale Muamalah Antapani Berdaya",
    baseLocation: "Masjid Baiturrahman Antapani",
    city: "Bandung",
    province: "Jawa Barat",
    region: "Jawa Barat & Tengah",
    address: "Jl. Terusan Jakarta No. 114, Antapani, Kota Bandung",
    latitude: -6.9175,
    longitude: 107.6591,
    status: "Aktif Mandiri",
    ibtScore: 93,
    coordinatorName: "Kang Ridwan Hakim, M.T.",
    phoneWa: "0811-2244-8877",
    openHours: "07.30 – 20.30 WIB",
    familiesCount: 56,
    qardhFundAmount: 112000000,
    services: ["Inkubator UMKM Halal", "Bengkel Motor Listrik", "Baitul Maal"],
    greenProgram: "Workshop Konversi Kendaraan Listrik & Upcycling",
  },
  {
    id: "POSKO-SMG-04",
    rtRwLabel: "RT 04 / RW 06",
    poskoName: "Posko Lumbung Umat Tembalang",
    baseLocation: "Masjid Al-Muhajirin Tembalang",
    city: "Semarang",
    province: "Jawa Tengah",
    region: "Jawa Barat & Tengah",
    address: "Jl. Banjarsari Selatan No. 9, Tembalang, Kota Semarang",
    latitude: -7.0558,
    longitude: 110.4381,
    status: "Siaga Layanan PHK",
    ibtScore: 84,
    coordinatorName: "Mas Wahyu Prasetyo",
    phoneWa: "0812-2800-9911",
    openHours: "08.00 – 19.00 WIB",
    familiesCount: 29,
    qardhFundAmount: 45000000,
    services: ["Klinik Konsultasi PHK", "Pelatihan Vokasi", "Sedekah Subuh"],
    greenProgram: "Sentra Kompos Organik & Bibit Cabai Warga",
  },
  {
    id: "POSKO-YOG-01",
    rtRwLabel: "RT 01 / RW 09",
    poskoName: "Posko Syariah Mandiri Kotagede",
    baseLocation: "Pendopo Muamalah Kotagede",
    city: "Yogyakarta",
    province: "DI Yogyakarta",
    region: "Jawa Barat & Tengah",
    address: "Jl. Mondorakan No. 31, Kotagede, Kota Yogyakarta",
    latitude: -7.8286,
    longitude: 110.3997,
    status: "Aktif Mandiri",
    ibtScore: 90,
    coordinatorName: "H. Arifin Purnomo",
    phoneWa: "0815-7890-2233",
    openHours: "08.00 – 20.00 WIB",
    familiesCount: 41,
    qardhFundAmount: 78000000,
    services: ["Koperasi Kerajinan Halal", "Qardhul Hasan 0%", "PLTS Komunal"],
    greenProgram: "Panel Surya Atap Masjid & Kemasan Ramah Alam",
  },
  {
    id: "POSKO-SBY-06",
    rtRwLabel: "RT 06 / RW 02",
    poskoName: "Sentra Ekonomi Sirkular Rungkut",
    baseLocation: "Masjid Darussalam Rungkut",
    city: "Surabaya",
    province: "Jawa Timur",
    region: "Jawa Timur",
    address: "Jl. Rungkut Asri Timur VIII No. 14, Kota Surabaya",
    latitude: -7.3264,
    longitude: 112.7824,
    status: "Aktif Mandiri",
    ibtScore: 92,
    coordinatorName: "H. Ahmad Fauzi",
    phoneWa: "0812-3000-5588",
    openHours: "07.00 – 21.00 WIB",
    familiesCount: 62,
    qardhFundAmount: 125000000,
    services: ["Klinik Usaha Eks-Pabrik", "Konsorsium B2B", "Dapur Halal"],
    greenProgram: "Sentra Maggot BSF & Solar Cart Kuliner",
  },
  {
    id: "POSKO-MDN-08",
    rtRwLabel: "RT 08 / RW 05",
    poskoName: "Posko Baitul Maal Medan Johor",
    baseLocation: "Masjid Taqwa Medan Johor",
    city: "Medan",
    province: "Sumatera Utara",
    region: "Sumatera",
    address: "Jl. Karya Wisata No. 72, Medan Johor, Kota Medan",
    latitude: 3.5321,
    longitude: 98.6652,
    status: "Siaga Layanan PHK",
    ibtScore: 81,
    coordinatorName: "Bang Zulham Nasution",
    phoneWa: "0812-6000-7744",
    openHours: "08.30 – 18.00 WIB",
    familiesCount: 27,
    qardhFundAmount: 48000000,
    services: ["Pendampingan PHK", "Modal Qardhul Hasan", "Bursa Kerja"],
    greenProgram: "Pengolahan Pupuk Cair Limbah Pasar",
  },
  {
    id: "POSKO-BPN-03",
    rtRwLabel: "RT 03 / RW 04",
    poskoName: "Posko Pangan Hijau Balikpapan",
    baseLocation: "Balai Pemberdayaan Damai",
    city: "Balikpapan",
    province: "Kalimantan Timur",
    region: "Kalimantan & Sulawesi",
    address: "Jl. MT Haryono No. 55, Damai, Balikpapan Selatan",
    latitude: -1.2421,
    longitude: 116.8639,
    status: "Rintisan Baru",
    ibtScore: 76,
    coordinatorName: "Bpk. Syamsuddin",
    phoneWa: "0813-5000-3322",
    openHours: "09.00 – 17.00 WITA",
    familiesCount: 19,
    qardhFundAmount: 32000000,
    services: ["Kaderisasi RT Berdaya", "Koperasi Pangan", "Sedekah Subuh"],
    greenProgram: "Pembibitan Sayur Organik & Bank Sampah",
  },
  {
    id: "POSKO-MKS-05",
    rtRwLabel: "RT 05 / RW 07",
    poskoName: "Posko Berdaya Panakkukang",
    baseLocation: "Masjid Al-Markaz Unit Panakkukang",
    city: "Makassar",
    province: "Sulawesi Selatan",
    region: "Kalimantan & Sulawesi",
    address: "Jl. Pengayoman Blok E No. 8, Panakkukang, Makassar",
    latitude: -5.1583,
    longitude: 119.4437,
    status: "Aktif Mandiri",
    ibtScore: 87,
    coordinatorName: "dr. Faisal Ramadhan",
    phoneWa: "0811-4100-6699",
    openHours: "08.00 – 20.00 WITA",
    familiesCount: 37,
    qardhFundAmount: 68000000,
    services: ["Klinik PHK & Nelayan", "Qardhul Hasan", "Pelatihan Halal"],
    greenProgram: "Budidaya Jamur Tiram & Pengering Ikan Tenaga Surya",
  },
];

// Equirectangular projection aligned with SVG viewBox="0 0 1000 500"
const projectToSvg = (lat: number, lng: number, id?: string) => {
  const minLng = 95.0;
  const maxLng = 141.0;
  const minLat = -11.0;
  const maxLat = 6.0;
  let cx = Math.min(970, Math.max(30, ((lng - minLng) / (maxLng - minLng)) * 1000));
  let cy = Math.min(470, Math.max(30, ((maxLat - lat) / (maxLat - minLat)) * 500));

  // Separate dense Jabodetabek & Central Java pins slightly for clean clicking and label legibility
  let labelDx = 0;
  let labelDy = -12;
  let anchor: "middle" | "start" | "end" = "middle";
  let shortLabel: string | undefined;

  if (id === "POSKO-JKS-05") {
    cx -= 10;
    cy -= 4;
    labelDx = -10;
    labelDy = -12;
    anchor = "end";
    shortLabel = "Jaksel";
  } else if (id === "POSKO-BKS-02") {
    cx += 10;
    cy -= 5;
    labelDx = 10;
    labelDy = -10;
    anchor = "start";
    shortLabel = "Bekasi";
  } else if (id === "POSKO-DPK-03") {
    cx -= 2;
    cy += 11;
    labelDx = -8;
    labelDy = 17;
    anchor = "end";
    shortLabel = "Depok";
  } else if (id === "POSKO-BDG-07") {
    labelDx = 10;
    labelDy = 15;
    anchor = "start";
  } else if (id === "POSKO-YOG-01") {
    labelDy = 17;
  }

  return {
    cx: Number(cx.toFixed(1)),
    cy: Number(cy.toFixed(1)),
    labelDx,
    labelDy,
    anchor,
    shortLabel,
  };
};

interface PoskoRTRWMapDirectoryProps {
  onNavigateToAcademy?: () => void;
  onOpenApplyModal?: () => void;
}

export const PoskoRTRWMapDirectory: React.FC<PoskoRTRWMapDirectoryProps> = ({
  onNavigateToAcademy,
  onOpenApplyModal,
}) => {
  const [poskoList, setPoskoList] = useState<PoskoRTRWItem[]>(INITIAL_POSKO_LIST);
  const [selectedRegion, setSelectedRegion] = useState<"Semua" | PoskoRegion>("Semua");
  const [selectedStatus, setSelectedStatus] = useState<"Semua" | PoskoStatus>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPosko, setSelectedPosko] = useState<PoskoRTRWItem>(INITIAL_POSKO_LIST[0]);
  const [hoveredPoskoId, setHoveredPoskoId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);

  // Registration form state
  const [formRtRw, setFormRtRw] = useState("RT 04 / RW 07");
  const [formPoskoName, setFormPoskoName] = useState("");
  const [formBaseLocation, setFormBaseLocation] = useState("");
  const [formCity, setFormCity] = useState("Malang");
  const [formProvince, setFormProvince] = useState("Jawa Timur");
  const [formRegion, setFormRegion] = useState<PoskoRegion>("Jawa Timur");
  const [formAddress, setFormAddress] = useState("");
  const [formCoordinator, setFormCoordinator] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formGreenProgram, setFormGreenProgram] = useState(
    "Bank Sampah Berkah & Urban Farming"
  );

  const filteredPosko = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return poskoList.filter((item) => {
      const matchRegion = selectedRegion === "Semua" || item.region === selectedRegion;
      const matchStatus = selectedStatus === "Semua" || item.status === selectedStatus;
      const matchSearch =
        q === "" ||
        item.city.toLowerCase().includes(q) ||
        item.province.toLowerCase().includes(q) ||
        item.rtRwLabel.toLowerCase().includes(q) ||
        item.poskoName.toLowerCase().includes(q) ||
        item.coordinatorName.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q);
      return matchRegion && matchStatus && matchSearch;
    });
  }, [poskoList, selectedRegion, selectedStatus, searchQuery]);

  const metrics = useMemo(() => {
    const totalFamilies = poskoList.reduce((acc, p) => acc + p.familiesCount, 0);
    const totalQardh = poskoList.reduce((acc, p) => acc + p.qardhFundAmount, 0);
    const avgIbt = Math.round(
      poskoList.reduce((acc, p) => acc + p.ibtScore, 0) / (poskoList.length || 1)
    );
    const uniqueCities = new Set(poskoList.map((p) => p.city)).size;
    return {
      totalPosko: poskoList.length,
      uniqueCities,
      totalFamilies,
      totalQardh,
      avgIbt,
    };
  }, [poskoList]);

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);

  const handleCopyAddress = (item: PoskoRTRWItem) => {
    const text = `${item.poskoName} (${item.rtRwLabel})\n${item.address}, ${item.city}, ${item.province}\nKoordinator: ${item.coordinatorName} (${item.phoneWa})`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFocusOnMap = (item: PoskoRTRWItem) => {
    setSelectedPosko(item);
    const el = document.getElementById("posko-rtrw-map-canvas");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const getCityPresetCoords = (region: PoskoRegion) => {
    switch (region) {
      case "Jabodetabek":
        return { lat: -6.24, lng: 106.85 };
      case "Jawa Barat & Tengah":
        return { lat: -7.15, lng: 109.2 };
      case "Jawa Timur":
        return { lat: -7.96, lng: 112.63 };
      case "Sumatera":
        return { lat: -0.94, lng: 100.35 };
      case "Kalimantan & Sulawesi":
        return { lat: -3.31, lng: 114.59 };
    }
  };

  const handleRegisterPosko = (e: React.FormEvent) => {
    e.preventDefault();
    const coords = getCityPresetCoords(formRegion);
    // Slight deterministic offset so overlapping region pins remain distinct
    const offsetLat = coords.lat + ((poskoList.length % 5) - 2) * 0.25;
    const offsetLng = coords.lng + ((poskoList.length % 4) - 1.5) * 0.35;

    const newItem: PoskoRTRWItem = {
      id: `POSKO-NEW-${Date.now().toString().slice(-3)}`,
      rtRwLabel: formRtRw.trim() || "RT 01 / RW 01",
      poskoName: formPoskoName.trim() || `Posko Berdaya ${formCity}`,
      baseLocation: formBaseLocation.trim() || "Masjid / Balai Warga Setempat",
      city: formCity.trim() || "Indonesia",
      province: formProvince.trim() || "Indonesia",
      region: formRegion,
      address: formAddress.trim() || `Wilayah ${formRtRw}, ${formCity}`,
      latitude: offsetLat,
      longitude: offsetLng,
      status: "Rintisan Baru",
      ibtScore: 74,
      coordinatorName: formCoordinator.trim() || "Pengurus RT/RW Berdaya",
      phoneWa: formPhone.trim() || "0812-0000-0000",
      openHours: "08.00 – 17.00 Waktu Setempat",
      familiesCount: 12,
      qardhFundAmount: 15000000,
      services: ["Pendataan PHK Warga", "Baitul Maal RT", "Kaderisasi Academy"],
      greenProgram: formGreenProgram.trim() || "Bank Sampah & Urban Farming",
    };

    setPoskoList((prev) => [newItem, ...prev]);
    setSelectedPosko(newItem);
    setSelectedRegion("Semua");
    setSelectedStatus("Semua");
    setSearchQuery("");
    setIsRegisterModalOpen(false);
    setFormPoskoName("");
    setFormBaseLocation("");
    setFormAddress("");
    setFormCoordinator("");
    setFormPhone("");
  };

  const getStatusStyle = (status: PoskoStatus) => {
    switch (status) {
      case "Aktif Mandiri":
        return {
          text: "text-emerald-700",
          dot: "bg-emerald-500",
          pinFill: "#10b981",
          pinRing: "#6ee7b7",
        };
      case "Siaga Layanan PHK":
        return {
          text: "text-amber-700",
          dot: "bg-amber-500",
          pinFill: "#f59e0b",
          pinRing: "#fcd34d",
        };
      case "Rintisan Baru":
        return {
          text: "text-sky-700",
          dot: "bg-sky-500",
          pinFill: "#0ea5e9",
          pinRing: "#7dd3fc",
        };
    }
  };

  return (
    <section
      id="posko-rtrw-section"
      className="bg-white rounded-3xl border border-emerald-200/90 shadow-sm overflow-hidden"
    >
      {/* Top Header Banner */}
      <div className="p-5 sm:p-7 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-emerald-600" />
            <span>Jaringan Teritorial RT/RW • Baldatun Thoyyibatun</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif">
            Peta Sebaran & Direktori Posko RT/RW Berdaya Mandiri
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Temukan titik layanan pendampingan korban PHK, Baitul Maal tingkat RT/RW, dan sentra
            ketahanan pangan hijau terdekat di berbagai kota Indonesia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {onNavigateToAcademy && (
            <button
              type="button"
              onClick={onNavigateToAcademy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-emerald-700" />
              <span>Kurikulum Kader RT/RW</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsRegisterModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-amber-300" />
            <span>Daftarkan Posko RT/RW</span>
          </button>
        </div>
      </div>

      {/* Aggregate Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4 sm:px-7 bg-slate-50/70 border-b border-slate-100">
        <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Titik Posko Aktif</div>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">
            {metrics.totalPosko} Posko
          </div>
          <div className="text-[11px] text-emerald-700 font-medium">
            Tersebar di {metrics.uniqueCities} Kota Besar
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Keluarga Terbina</div>
          <div className="text-lg sm:text-xl font-extrabold text-teal-800 mt-0.5">
            {metrics.totalFamilies} KK
          </div>
          <div className="text-[11px] text-teal-700 font-medium">
            Pendampingan Ekonomi & Pangan
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Dana Bergulir RT/RW</div>
          <div className="text-lg sm:text-xl font-extrabold text-emerald-800 mt-0.5">
            {formatRupiah(metrics.totalQardh)}
          </div>
          <div className="text-[11px] text-emerald-700 font-medium">
            Qardhul Hasan & Baitul Maal
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200/80">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">
            Rata-Rata Skor IBT
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-amber-700 mt-0.5">
            {metrics.avgIbt} / 100
          </div>
          <div className="text-[11px] text-amber-700 font-medium">
            Indeks Baldatun Thoyyibatun
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 sm:px-7 border-b border-slate-100 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kota, RT/RW, nama masjid, atau koordinator posko..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Status Filter Segmented Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start lg:self-auto">
            {(["Semua", "Aktif Mandiri", "Siaga Layanan PHK", "Rintisan Baru"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                    selectedStatus === st
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {st === "Semua" ? "Semua Status" : st}
                </button>
              )
            )}
          </div>
        </div>

        {/* Region Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              "Semua",
              "Jabodetabek",
              "Jawa Barat & Tengah",
              "Jawa Timur",
              "Sumatera",
              "Kalimantan & Sulawesi",
            ] as const
          ).map((reg) => (
            <button
              key={reg}
              type="button"
              onClick={() => setSelectedRegion(reg)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                selectedRegion === reg
                  ? "bg-emerald-700 text-white border-emerald-700"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-slate-900"
              }`}
            >
              {reg === "Semua" ? "Semua Wilayah" : reg}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map + Active Posko Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Archipelago Map (7 cols) */}
        <div
          id="posko-rtrw-map-canvas"
          className="lg:col-span-7 bg-slate-950 p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80 text-xs">
            <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <span>Klik titik kota pada peta untuk melihat detail posko RT/RW</span>
            </span>
            <span className="text-[11px] text-slate-400">
              Menampilkan {filteredPosko.length} dari {poskoList.length} Posko
            </span>
          </div>

          <div className="relative my-3 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-800 overflow-hidden">
            <svg viewBox="0 0 1000 500" className="w-full h-auto block select-none">
              <defs>
                <linearGradient id="poskoIslandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#047857" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Subtle Coordinate Grid Lines */}
              <line x1="0" y1="136" x2="1000" y2="136" stroke="#f59e0b" strokeOpacity="0.22" strokeDasharray="6 6" />
              <line x1="0" y1="294" x2="1000" y2="294" stroke="#334155" strokeOpacity="0.4" />
              <line x1="250" y1="0" x2="250" y2="500" stroke="#334155" strokeOpacity="0.35" />
              <line x1="500" y1="0" x2="500" y2="500" stroke="#334155" strokeOpacity="0.35" />
              <line x1="750" y1="0" x2="750" y2="500" stroke="#334155" strokeOpacity="0.35" />

              {/* Indonesia Islands aligned to equirectangular coordinates */}
              {/* Sumatra */}
              <path
                d="M 55,55 L 110,105 L 155,175 L 215,265 L 235,325 L 210,338 L 165,280 L 125,215 L 88,155 L 58,100 Z"
                fill="url(#poskoIslandGrad)"
                stroke="#10b981"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              {/* Java aligned with -6..-8.5 lat (y ~352..415) */}
              <path
                d="M 225,355 L 330,366 L 425,382 L 432,412 L 335,412 L 238,388 Z"
                fill="url(#poskoIslandGrad)"
                stroke="#10b981"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              {/* Madura */}
              <ellipse cx="408" cy="376" rx="22" ry="7" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              {/* Kalimantan */}
              <path
                d="M 325,105 L 420,98 L 485,152 L 490,235 L 445,275 L 350,270 L 312,210 Z"
                fill="url(#poskoIslandGrad)"
                stroke="#10b981"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              {/* Sulawesi */}
              <path
                d="M 540,145 L 595,150 L 615,178 L 568,208 L 588,248 L 568,318 L 538,322 L 542,235 L 522,202 Z"
                fill="url(#poskoIslandGrad)"
                stroke="#10b981"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
              {/* Bali & Nusa Tenggara */}
              <ellipse cx="452" cy="418" rx="12" ry="6" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="482" cy="422" rx="14" ry="7" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="525" cy="424" rx="22" ry="7" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="585" cy="425" rx="30" ry="7" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="645" cy="436" rx="26" ry="8" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              {/* Maluku */}
              <path d="M 695,135 L 716,150 L 710,185 L 692,165 Z" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="680" cy="245" rx="16" ry="10" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              <ellipse cx="735" cy="248" rx="25" ry="9" fill="url(#poskoIslandGrad)" stroke="#10b981" strokeOpacity="0.5" />
              {/* Papua */}
              <path
                d="M 760,210 L 815,205 L 875,235 L 942,250 L 945,352 L 880,348 L 820,300 L 780,250 Z"
                fill="url(#poskoIslandGrad)"
                stroke="#10b981"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />

              {/* Interactive Posko Pins with Animated Pulse Rings */}
              {filteredPosko.map((item, idx) => {
                const { cx, cy, labelDx, labelDy, anchor, shortLabel } = projectToSvg(
                  item.latitude,
                  item.longitude,
                  item.id
                );
                const isSelected = selectedPosko.id === item.id;
                const isHovered = hoveredPoskoId === item.id;
                const st = getStatusStyle(item.status);
                const displayCity = isSelected || isHovered ? item.city : shortLabel || item.city;
                const delayClass = `posko-pulse-delay-${idx % 4}`;

                return (
                  <g
                    key={item.id}
                    transform={`translate(${cx}, ${cy})`}
                    onClick={() => setSelectedPosko(item)}
                    onMouseEnter={() => setHoveredPoskoId(item.id)}
                    onMouseLeave={() => setHoveredPoskoId(null)}
                    className="cursor-pointer posko-marker-group"
                  >
                    {/* Invisible enlarged hit target for effortless clicking */}
                    <circle r="18" fill="transparent" />

                    {/* Pulse Rings */}
                    {isSelected ? (
                      <>
                        <circle
                          r="11"
                          fill="#fbbf24"
                          fillOpacity="0.28"
                          stroke="#fbbf24"
                          strokeWidth="1.5"
                          className="posko-marker-ring-selected"
                        />
                        <circle
                          r="11"
                          fill="none"
                          stroke="#fde68a"
                          strokeWidth="1.2"
                          className="posko-marker-ring-delayed"
                        />
                        <circle
                          r="16"
                          fill="#fbbf24"
                          fillOpacity="0.18"
                          stroke="#fbbf24"
                          strokeOpacity="0.7"
                          strokeWidth="1.2"
                        />
                      </>
                    ) : (
                      <circle
                        r="8.5"
                        fill={st.pinFill}
                        fillOpacity="0.28"
                        stroke={st.pinRing}
                        strokeWidth="1.2"
                        className={`posko-marker-ring ${delayClass}`}
                      />
                    )}

                    {/* Core Pin */}
                    <circle
                      r={isSelected ? 9.5 : isHovered ? 8.5 : 7}
                      fill={isSelected ? "#fbbf24" : st.pinFill}
                      stroke={isHovered && !isSelected ? "#ffffff" : "#020617"}
                      strokeWidth="2"
                      className="posko-marker-core"
                    />

                    {/* Inner highlight dot */}
                    <circle
                      r={isSelected ? 3 : 2}
                      fill={isSelected ? "#020617" : "#ffffff"}
                      fillOpacity={isSelected ? 0.55 : 0.75}
                      className="pointer-events-none"
                    />

                    <text
                      x={labelDx}
                      y={isSelected ? (labelDy > 0 ? labelDy + 3 : labelDy - 3) : labelDy}
                      textAnchor={anchor}
                      fill={isSelected ? "#fde68a" : isHovered ? "#ffffff" : "#e2e8f0"}
                      fontSize={isSelected || isHovered ? "12" : "10"}
                      fontWeight={isSelected || isHovered ? "700" : "600"}
                      className="pointer-events-none"
                    >
                      {displayCity}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Subtle Hover Info Bar at Bottom-Left of Map */}
            {hoveredPoskoId && (() => {
              const hovered = filteredPosko.find((p) => p.id === hoveredPoskoId);
              if (!hovered) return null;
              return (
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-sm rounded-xl bg-slate-950/90 border border-amber-400/40 px-3 py-2 text-[11px] text-slate-100 shadow-lg backdrop-blur-xs pointer-events-none flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-bold text-amber-300 truncate">
                      {hovered.poskoName} ({hovered.rtRwLabel})
                    </div>
                    <div className="text-slate-300 truncate">
                      {hovered.city} · {hovered.familiesCount} KK · Skor IBT {hovered.ibtScore}/100
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] font-bold text-emerald-300">Klik Detail</span>
                </div>
              );
            })()}
          </div>

          {/* Map Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-slate-300">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Aktif Mandiri</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>Siaga Layanan PHK</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                <span>Rintisan Baru</span>
              </span>
            </div>
            <span className="text-slate-400">Pin Kuning = Posko Dipilih</span>
          </div>
        </div>

        {/* Selected Posko Detail Panel (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 bg-slate-50/60 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-emerald-800">{selectedPosko.rtRwLabel}</span>
                  <span>·</span>
                  <span>
                    {selectedPosko.city}, {selectedPosko.province}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif leading-snug">
                  {selectedPosko.poskoName}
                </h3>
                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{selectedPosko.baseLocation}</span>
                </p>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-center shrink-0">
                <div className="text-[10px] font-semibold text-amber-800 uppercase">Skor IBT</div>
                <div className="text-base font-black text-amber-900">{selectedPosko.ibtScore}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold">
              <span
                className={`w-2 h-2 rounded-full ${getStatusStyle(selectedPosko.status).dot}`}
              />
              <span className={getStatusStyle(selectedPosko.status).text}>
                {selectedPosko.status}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600 font-normal">Wilayah {selectedPosko.region}</span>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[10px] text-slate-500 uppercase">Keluarga Terbina</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {selectedPosko.familiesCount} KK Berdaya
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[10px] text-slate-500 uppercase">Dana Bergulir RT</div>
                <div className="text-sm font-bold text-emerald-800 mt-0.5">
                  {formatRupiah(selectedPosko.qardhFundAmount)}
                </div>
              </div>
            </div>

            {/* Address & Coordinator */}
            <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2 text-xs">
              <div className="flex items-start gap-2 text-slate-700">
                <Navigation className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{selectedPosko.address}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Users className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>
                  Koordinator: <strong>{selectedPosko.coordinatorName}</strong>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{selectedPosko.phoneWa}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>{selectedPosko.openHours}</span>
                </span>
              </div>
            </div>

            {/* Green Program & Services */}
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2">
                <Leaf className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Program Hijau Unggulan: </span>
                  <span>{selectedPosko.greenProgram}</span>
                </div>
              </div>

              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Layanan Tersedia: </span>
                <span>{selectedPosko.services.join(" · ")}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleCopyAddress(selectedPosko)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
            >
              {copiedId === selectedPosko.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Alamat & Kontak Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-600" />
                  <span>Salin Alamat & Kontak</span>
                </>
              )}
            </button>

            {onOpenApplyModal && (
              <button
                type="button"
                onClick={onOpenApplyModal}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                <span>Ajukan Pendampingan</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Directory Grid of Posko Across Cities */}
      <div className="p-5 sm:p-7 border-t border-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 font-serif">
              Direktori Titik Posko RT/RW Berdaya Mandiri Lintas Kota
            </h3>
            <p className="text-xs text-slate-500">
              Menampilkan {filteredPosko.length} posko sesuai filter wilayah dan status
            </p>
          </div>
          {(selectedRegion !== "Semua" || selectedStatus !== "Semua" || searchQuery !== "") && (
            <button
              type="button"
              onClick={() => {
                setSelectedRegion("Semua");
                setSelectedStatus("Semua");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-600 underline cursor-pointer"
            >
              Reset Filter Direktori
            </button>
          )}
        </div>

        {filteredPosko.length === 0 ? (
          <div className="py-10 text-center rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <MapPin className="w-7 h-7 text-slate-400 mx-auto" />
            <p className="text-xs sm:text-sm text-slate-600">
              Belum ada posko RT/RW yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => setIsRegisterModalOpen(true)}
              className="text-xs font-bold text-emerald-700 underline cursor-pointer"
            >
              + Daftarkan posko di kota Anda
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredPosko.map((item) => {
              const isSelected = selectedPosko.id === item.id;
              const st = getStatusStyle(item.status);
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedPosko(item)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? "bg-emerald-50/60 border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm"
                      : "bg-slate-50/70 border-slate-200/90 hover:border-emerald-400"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-mono font-bold text-emerald-800">{item.rtRwLabel}</span>
                      <span className={`inline-flex items-center gap-1 font-semibold ${st.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        <span>{item.status}</span>
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-900 line-clamp-1">
                        {item.poskoName}
                      </h4>
                      <div className="text-xs font-medium text-teal-800">
                        {item.city}, {item.province}
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-600 line-clamp-2">{item.address}</p>

                    <div className="text-[11px] text-slate-600 flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3 h-3 text-teal-600" />
                        <span>{item.familiesCount} KK</span>
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Award className="w-3 h-3 text-amber-600" />
                        <span>IBT {item.ibtScore}/100</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-slate-500 truncate">{item.coordinatorName}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFocusOnMap(item);
                      }}
                      className="font-bold text-emerald-700 hover:text-emerald-600 shrink-0 cursor-pointer"
                    >
                      Lihat di Peta →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal: Daftarkan Posko RT/RW Baru */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-emerald-200 shadow-2xl p-6 space-y-4 my-6">
            <button
              type="button"
              onClick={() => setIsRegisterModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              aria-label="Tutup form pendaftaran posko"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                Ekspansi Jaringan Teritorial Umat
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-serif">
                Daftarkan Titik Posko RT/RW Berdaya Mandiri
              </h3>
              <p className="text-xs text-slate-600">
                Posko yang didaftarkan akan langsung tampil pada peta sebaran dan direktori kota.
              </p>
            </div>

            <form onSubmit={handleRegisterPosko} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nomor RT / RW</label>
                  <input
                    type="text"
                    required
                    value={formRtRw}
                    onChange={(e) => setFormRtRw(e.target.value)}
                    placeholder="Contoh: RT 04 / RW 07"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Wilayah</label>
                  <select
                    value={formRegion}
                    onChange={(e) => setFormRegion(e.target.value as PoskoRegion)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Jabodetabek">Jabodetabek</option>
                    <option value="Jawa Barat & Tengah">Jawa Barat & Tengah</option>
                    <option value="Jawa Timur">Jawa Timur</option>
                    <option value="Sumatera">Sumatera</option>
                    <option value="Kalimantan & Sulawesi">Kalimantan & Sulawesi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Nama Posko</label>
                <input
                  type="text"
                  required
                  value={formPoskoName}
                  onChange={(e) => setFormPoskoName(e.target.value)}
                  placeholder="Contoh: Posko Berdaya Masjid Al-Ikhlas"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Kota / Kabupaten</label>
                  <input
                    type="text"
                    required
                    value={formCity}
                    onChange={(e) => setFormCity(e.target.value)}
                    placeholder="Contoh: Malang"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Provinsi</label>
                  <input
                    type="text"
                    required
                    value={formProvince}
                    onChange={(e) => setFormProvince(e.target.value)}
                    placeholder="Contoh: Jawa Timur"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Lokasi Markas (Masjid / Balai Warga)
                </label>
                <input
                  type="text"
                  required
                  value={formBaseLocation}
                  onChange={(e) => setFormBaseLocation(e.target.value)}
                  placeholder="Contoh: Serambi Masjid Jami Al-Ikhlas"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Alamat Lengkap</label>
                <input
                  type="text"
                  required
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="Nama jalan, kelurahan, kecamatan..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nama Koordinator</label>
                  <input
                    type="text"
                    required
                    value={formCoordinator}
                    onChange={(e) => setFormCoordinator(e.target.value)}
                    placeholder="Contoh: Ust. Fathur Rahman"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Nomor WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Program Hijau Unggulan
                </label>
                <input
                  type="text"
                  value={formGreenProgram}
                  onChange={(e) => setFormGreenProgram(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold shadow-md cursor-pointer"
                >
                  Terbitkan Posko ke Peta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
