import React, { useState } from "react";
import { BookOpen, Check, Copy, MessageSquareText, Eye, EyeOff } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { AssistantMode } from "./VirtualAssistantBerdaya";

interface HaditsSanadSectionProps {
  onOpenAssistant?: (promptText?: string, mode?: AssistantMode) => void;
}

type ClauseId = "all" | "walau-ayah" | "israiliyyat" | "validitas";

interface HadithClause {
  id: Exclude<ClauseId, "all">;
  index: string;
  label: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  title: string;
  explanation: string;
  principleLabel: string;
  principleText: string;
}

const HADITH_SOURCE = "Shahih Al-Bukhari no. 3461";
const HADITH_NARRATOR =
  "‘Abdullah bin ‘Amr bin al-‘Ash radhiyallahu ‘anhuma";
const HADITH_SCHOLAR_REF = "Syarah Ibnu Hajar al-Asqalani dalam Fathul Bari";

const HADITH_CLAUSES: HadithClause[] = [
  {
    id: "walau-ayah",
    index: "01",
    label: "Walau Satu Ayat",
    arabic: "بَلِّغُوا عَنِّي وَلَوْ آيَةً",
    transliteration: "Ballighū ‘annī walau āyah,",
    meaning: "Sampaikanlah dariku walau hanya satu ayat.",
    title: "Makna “walau āyah” (walau satu ayat)",
    explanation:
      "Perintah untuk menyampaikan kebaikan dan ajaran sistem tatanan kehidupan beragama tidak mengharuskan seseorang menunggu menjadi ulama besar terlebih dahulu. Meski secara harfiah merujuk pada satu ayat Al-Qur'an, para ulama juga memaknainya mencakup satu kalimat hadits yang shahih atau satu hukum agama yang benar-benar dipahami.",
    principleLabel: "Sikap Pengamalan",
    principleText:
      "Sampaikan ilmu yang pasti dan benar-benar dipahami, mulai dari lingkup keluarga, posko, dan komunitas terdekat.",
  },
  {
    id: "israiliyyat",
    index: "02",
    label: "Kisah Isra'iliyyat",
    arabic: "وَحَدِّثُوا عَنْ بَنِي إِسْرَائِيلَ وَلَا حَرَجَ",
    transliteration: "wa ḥadditsū ‘an Banī Isrā’īla wa lā ḥaraj,",
    meaning:
      "Ceritakanlah (kisah) dari Bani Israil dan tidak ada dosa (selama tidak bertentangan dengan syariat).",
    title: "Keringanan kisah Isra'iliyyat",
    explanation:
      "Kalimat kedua membolehkan penukilan kisah dari Bani Israil sebagai pelajaran atau nasihat, dengan syarat isinya tidak bertentangan dengan Al-Qur'an dan Sunnah. Untuk perkara yang tidak dikonfirmasi kebenaran maupun kedustaannya oleh syariat, sikap seorang Muslim adalah tidak membenarkan dan tidak pula mendustakannya.",
    principleLabel: "Sikap Pengamalan",
    principleText:
      "Tawaqquf terhadap rincian yang tidak dikonfirmasi wahyu; ambil hikmah hanya jika selaras dengan Al-Qur'an dan Sunnah.",
  },
  {
    id: "validitas",
    index: "03",
    label: "Peringatan Validitas",
    arabic: "وَمَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ",
    transliteration:
      "wa man kadzaba ‘alayya muta‘ammidan falyatabawwa’ maq‘adahu minan-nār.",
    meaning:
      "Dan barang siapa yang berdusta atas namaku dengan sengaja, maka hendaklah ia mempersiapkan tempat duduknya di neraka.",
    title: "Peringatan ketat soal validitas",
    explanation:
      "Kalimat penutup menjadi pagar utama. Seseorang hanya boleh menyampaikan ajaran yang benar-benar diketahui kebenarannya dan jelas sumbernya. Menafsirkan sistem tatanan kehidupan beragama secara serampangan, menyebarkan hadits palsu, atau mengatasnamakan Nabi ﷺ secara tidak benar termasuk ancaman berat dalam hadits ini.",
    principleLabel: "Sikap Pengamalan",
    principleText:
      "Wajib verifikasi sanad, rujukan kitab, dan pemahaman ulama muktabar sebelum menyebarkan dalil ke publik.",
  },
];

const FULL_ARABIC = HADITH_CLAUSES.map((c) => c.arabic).join("، ");
const FULL_TRANSLITERATION = HADITH_CLAUSES.map((c) => c.transliteration).join(" ");
const FULL_TRANSLATION = HADITH_CLAUSES.map((c) => c.meaning).join(" ");

export const HaditsSanadSection: React.FC<HaditsSanadSectionProps> = ({
  onOpenAssistant,
}) => {
  const { isHaramNight } = useTheme();
  const [selectedClause, setSelectedClause] = useState<ClauseId>("all");
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [copied, setCopied] = useState(false);

  const visibleClauses =
    selectedClause === "all"
      ? HADITH_CLAUSES
      : HADITH_CLAUSES.filter((clause) => clause.id === selectedClause);

  const handleCopyHadith = async () => {
    const formattedText = [
      `${HADITH_SOURCE} (${HADITH_NARRATOR})`,
      "",
      FULL_ARABIC,
      "",
      `Transliterasi: ${FULL_TRANSLITERATION}`,
      "",
      `Artinya: "${FULL_TRANSLATION}"`,
      "",
      `Keterangan: ${HADITH_SCHOLAR_REF}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = formattedText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="kajian-hadits-sanad"
      aria-labelledby="hadits-3461-heading"
      className={`rounded-3xl border transition-colors ${
        isHaramNight
          ? "bg-[#0B101C] border-amber-400/20 text-slate-100"
          : "bg-[#FAF8F4] border-stone-200 text-stone-900"
      }`}
    >
      <div className="p-6 sm:p-8 lg:p-10 space-y-8">
        {/* Editorial Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b ${
            isHaramNight ? "border-slate-800" : "border-stone-200"
          }`}
        >
          <div className="space-y-2.5 max-w-2xl">
            <div
              className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
                isHaramNight ? "text-amber-300/90" : "text-stone-500"
              }`}
            >
              <span className="font-medium">{HADITH_SOURCE}</span>
              <span aria-hidden="true">·</span>
              <span>Dari {HADITH_NARRATOR}</span>
            </div>
            <h2
              id="hadits-3461-heading"
              className={`font-serif text-2xl sm:text-3xl font-semibold tracking-tight leading-snug ${
                isHaramNight ? "text-slate-50" : "text-stone-900"
              }`}
            >
              Amanah Menyampaikan Ilmu & Validitas Riwayat
            </h2>
          </div>

          {/* Utility Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowTransliteration((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                isHaramNight
                  ? "bg-slate-900/70 border-slate-700 text-slate-200 hover:border-amber-400/50 hover:text-amber-200 focus-visible:ring-amber-400"
                  : "bg-white border-stone-200 text-stone-700 hover:border-stone-400 hover:text-stone-900 focus-visible:ring-emerald-700"
              }`}
            >
              {showTransliteration ? (
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {showTransliteration
                  ? "Sembunyikan Transliterasi"
                  : "Tampilkan Transliterasi"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleCopyHadith}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                copied
                  ? isHaramNight
                    ? "bg-emerald-900/60 border-emerald-500/60 text-emerald-200 focus-visible:ring-emerald-400"
                    : "bg-emerald-700 border-emerald-700 text-white focus-visible:ring-emerald-700"
                  : isHaramNight
                  ? "bg-slate-900/70 border-slate-700 text-slate-200 hover:border-amber-400/50 hover:text-amber-200 focus-visible:ring-amber-400"
                  : "bg-white border-stone-200 text-stone-700 hover:border-stone-400 hover:text-stone-900 focus-visible:ring-emerald-700"
              }`}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Tersalin" : "Salin Hadits"}</span>
            </button>
          </div>
        </div>

        {/* Matan (Complete Arabic Script) */}
        <div className="space-y-6">
          <div
            dir="rtl"
            lang="ar"
            className={`font-arabic text-right sm:text-center text-2xl sm:text-3xl lg:text-[2.1rem] leading-[2.15] tracking-normal py-2 ${
              isHaramNight ? "text-amber-100" : "text-stone-900"
            }`}
          >
            {HADITH_CLAUSES.map((clause, idx) => {
              const isFocused = selectedClause === clause.id;
              const isDimmed = selectedClause !== "all" && !isFocused;
              return (
                <React.Fragment key={clause.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedClause((prev) =>
                        prev === clause.id ? "all" : clause.id
                      )
                    }
                    title={`Fokus kajian: ${clause.label}`}
                    className={`inline text-right sm:text-center rounded-md px-1.5 py-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                      isFocused
                        ? isHaramNight
                          ? "bg-amber-400/18 text-amber-200 underline decoration-amber-400/70 underline-offset-[10px] focus-visible:ring-amber-400"
                          : "bg-emerald-900/10 text-emerald-950 underline decoration-emerald-700/60 underline-offset-[10px] focus-visible:ring-emerald-700"
                        : isDimmed
                        ? isHaramNight
                          ? "text-slate-500 hover:text-amber-100 focus-visible:ring-amber-400"
                          : "text-stone-400 hover:text-stone-800 focus-visible:ring-emerald-700"
                        : isHaramNight
                        ? "hover:bg-amber-400/10 focus-visible:ring-amber-400"
                        : "hover:bg-stone-200/70 focus-visible:ring-emerald-700"
                    }`}
                  >
                    {clause.arabic}
                  </button>
                  {idx < HADITH_CLAUSES.length - 1 && (
                    <span
                      className={`mx-1 ${
                        isHaramNight ? "text-amber-400/70" : "text-stone-400"
                      }`}
                    >
                      ،
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Transliteration */}
          {showTransliteration && (
            <div className="max-w-3xl mx-auto text-center space-y-1.5">
              <div
                className={`text-xs font-medium ${
                  isHaramNight ? "text-slate-400" : "text-stone-500"
                }`}
              >
                Transliterasi
              </div>
              <p
                className={`text-sm sm:text-base italic leading-relaxed ${
                  isHaramNight ? "text-slate-300" : "text-stone-700"
                }`}
              >
                {HADITH_CLAUSES.map((clause, idx) => {
                  const isFocused = selectedClause === clause.id;
                  const isDimmed = selectedClause !== "all" && !isFocused;
                  return (
                    <React.Fragment key={clause.id}>
                      <span
                        className={`transition-opacity duration-200 ${
                          isDimmed ? "opacity-40" : "opacity-100"
                        } ${
                          isFocused
                            ? isHaramNight
                              ? "text-amber-200 font-medium"
                              : "text-emerald-900 font-medium"
                            : ""
                        }`}
                      >
                        {clause.transliteration}
                      </span>
                      {idx < HADITH_CLAUSES.length - 1 ? " " : ""}
                    </React.Fragment>
                  );
                })}
              </p>
            </div>
          )}

          {/* Translation Pull Quote (hairline top & bottom, no thick left bar) */}
          <blockquote
            className={`max-w-3xl mx-auto py-6 border-y text-center space-y-2 ${
              isHaramNight ? "border-amber-400/18" : "border-stone-200"
            }`}
          >
            <p
              className={`font-serif text-base sm:text-lg leading-relaxed ${
                isHaramNight ? "text-slate-100" : "text-stone-800"
              }`}
            >
              “
              {HADITH_CLAUSES.map((clause, idx) => {
                const isFocused = selectedClause === clause.id;
                const isDimmed = selectedClause !== "all" && !isFocused;
                return (
                  <React.Fragment key={clause.id}>
                    <span
                      className={`transition-opacity duration-200 ${
                        isDimmed ? "opacity-40" : "opacity-100"
                      } ${
                        isFocused
                          ? isHaramNight
                            ? "text-amber-200"
                            : "text-emerald-950"
                          : ""
                      }`}
                    >
                      {clause.meaning}
                    </span>
                    {idx < HADITH_CLAUSES.length - 1 ? " " : ""}
                  </React.Fragment>
                );
              })}
              ”
            </p>
            <footer
              className={`text-xs ${
                isHaramNight ? "text-slate-400" : "text-stone-500"
              }`}
            >
              HR. Al-Bukhari no. 3461 · Terjemahan Indonesia
            </footer>
          </blockquote>
        </div>

        {/* Scholarly Commentary Interactive Filter */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div
                className={`flex items-center gap-2 text-sm font-semibold ${
                  isHaramNight ? "text-slate-100" : "text-stone-900"
                }`}
              >
                <BookOpen
                  className={`w-4 h-4 shrink-0 ${
                    isHaramNight ? "text-amber-300" : "text-emerald-800"
                  }`}
                  aria-hidden="true"
                />
                <h3>Kandungan Penting Hadits</h3>
              </div>
              <p
                className={`text-xs sm:text-sm max-w-2xl ${
                  isHaramNight ? "text-slate-400" : "text-stone-600"
                }`}
              >
                Potongan awal hadits ini sering dikutip terpisah, padahal para
                ulama ({HADITH_SCHOLAR_REF}) menyoroti kaitan erat ketiga bagian
                kalimatnya.
              </p>
            </div>

            {/* Interactive Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Pilih bagian kandungan hadits"
              className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-lg shrink-0 ${
                isHaramNight ? "bg-slate-900/90" : "bg-stone-200/70"
              }`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedClause === "all"}
                onClick={() => setSelectedClause("all")}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedClause === "all"
                    ? isHaramNight
                      ? "bg-amber-400 text-slate-950"
                      : "bg-white text-stone-900 shadow-sm"
                    : isHaramNight
                    ? "text-slate-300 hover:text-amber-200"
                    : "text-stone-600 hover:text-stone-900"
                }`}
              >
                Semua
              </button>
              {HADITH_CLAUSES.map((clause) => {
                const active = selectedClause === clause.id;
                return (
                  <button
                    key={clause.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedClause(clause.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? isHaramNight
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white text-stone-900 shadow-sm"
                        : isHaramNight
                        ? "text-slate-300 hover:text-amber-200"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {clause.index}. {clause.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Hairline Rows (no nested card-in-card borders, no thick left bars) */}
          <div
            className={`divide-y border-t ${
              isHaramNight
                ? "divide-slate-800 border-slate-800"
                : "divide-stone-200 border-stone-200"
            }`}
          >
            {visibleClauses.map((clause) => (
              <article
                key={clause.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <div
                    className={`text-xs font-mono tabular-nums ${
                      isHaramNight ? "text-amber-300" : "text-emerald-800"
                    }`}
                  >
                    Bagian {clause.index}
                  </div>
                  <h4
                    className={`font-serif text-lg font-semibold leading-snug ${
                      isHaramNight ? "text-slate-50" : "text-stone-900"
                    }`}
                  >
                    {clause.title}
                  </h4>
                  <p
                    dir="rtl"
                    lang="ar"
                    className={`font-arabic text-xl leading-loose pt-1 ${
                      isHaramNight ? "text-amber-200/90" : "text-emerald-900"
                    }`}
                  >
                    {clause.arabic}
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-3 max-w-2xl">
                  <p
                    className={`text-sm sm:text-[15px] leading-[1.75] ${
                      isHaramNight ? "text-slate-300" : "text-stone-700"
                    }`}
                  >
                    {clause.explanation}
                  </p>
                  <div
                    className={`text-xs leading-relaxed pt-1 ${
                      isHaramNight ? "text-slate-400" : "text-stone-600"
                    }`}
                  >
                    <span
                      className={`font-semibold ${
                        isHaramNight ? "text-emerald-300" : "text-emerald-900"
                      }`}
                    >
                      {clause.principleLabel}:
                    </span>{" "}
                    {clause.principleText}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Quiet Editorial Action Footer */}
        <div
          className={`pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            isHaramNight ? "border-slate-800" : "border-stone-200"
          }`}
        >
          <p
            className={`text-xs ${
              isHaramNight ? "text-slate-400" : "text-stone-500"
            }`}
          >
            Rujukan: Shahih Al-Bukhari no. 3461 · Kitab Ahadits al-Anbiya’ ·
            Syarah Fathul Bari
          </p>

          {onOpenAssistant && (
            <button
              type="button"
              onClick={() =>
                onOpenAssistant(
                  "Jelaskan lebih dalam adab menyampaikan ilmu dan kaidah menjaga validitas hadits menurut Shahih Al-Bukhari no. 3461 serta penerapannya dalam dakwah dan literasi ekonomi syariah.",
                  "syariah"
                )
              }
              className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                isHaramNight
                  ? "bg-emerald-700/80 hover:bg-emerald-600 text-white focus-visible:ring-emerald-400"
                  : "bg-emerald-900 hover:bg-emerald-800 text-white focus-visible:ring-emerald-700"
              }`}
            >
              <MessageSquareText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Diskusi Syarah di Berdaya AI</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
