"use client";

interface PillarData {
  ganji: string;
  ganji_kr?: string;
  gan: string;
  ji: string;
  gan_ohaeng: string;
  ji_ohaeng: string;
  gan_eumyang: string;
  ji_eumyang: string;
  gan_sipsung: string;
  ji_sipsung: string;
  janggan: { gan: string; sipsung: string; role: string }[];
}

/* 젠 톤 오행 색상 */
const OHAENG_STYLE: Record<string, { bg: string; text: string; border: string }> = {
  "\u6728": { bg: "bg-[#e8f0e8]", text: "text-[#3d6b4f]", border: "border-[#c4d8c4]" },
  "\u706B": { bg: "bg-[#f5e8e6]", text: "text-[#9a3b3b]", border: "border-[#e0c4c0]" },
  "\u571F": { bg: "bg-[#f2eddf]", text: "text-[#8b7335]", border: "border-[#ddd4b8]" },
  "\u91D1": { bg: "bg-[#ecedef]", text: "text-[#5c5c5c]", border: "border-[#d0d0d2]" },
  "\u6C34": { bg: "bg-[#e6ecf2]", text: "text-[#2c4a6e]", border: "border-[#c0cfe0]" },
};

const OHAENG_KR: Record<string, string> = {
  "\u6728": "목", "\u706B": "화", "\u571F": "토", "\u91D1": "금", "\u6C34": "수",
};

function OhaengDot({ ohaeng }: { ohaeng: string }) {
  const colors: Record<string, string> = {
    "\u6728": "bg-[#3d6b4f]", "\u706B": "bg-[#9a3b3b]", "\u571F": "bg-[#8b7335]",
    "\u91D1": "bg-[#5c5c5c]", "\u6C34": "bg-[#2c4a6e]",
  };
  return <span className={`inline-block w-1.5 h-1.5 rounded-full ${colors[ohaeng] || "bg-gray-300"}`} />;
}

export default function PillarDisplay({
  label,
  pillar,
  highlight,
}: {
  label: string;
  pillar: PillarData;
  highlight?: boolean;
}) {
  const ganStyle = OHAENG_STYLE[pillar.gan_ohaeng] || { bg: "bg-[#f0ece5]", text: "text-[#44403c]", border: "border-[#d6d0c4]" };
  const jiStyle = OHAENG_STYLE[pillar.ji_ohaeng] || { bg: "bg-[#f0ece5]", text: "text-[#44403c]", border: "border-[#d6d0c4]" };

  return (
    <div className={`flex flex-col items-center ${highlight ? "relative" : ""}`}>
      {/* 일주 하이라이트 — 적갈 톤 */}
      {highlight && (
        <div className="absolute -inset-2.5 rounded-2xl bg-[#f5e8e6]/60 border border-[#9a3b3b]/20 -z-10" />
      )}

      {/* 라벨 */}
      <div className={`text-[11px] font-medium mb-2 tracking-wider ${highlight ? "text-[#9a3b3b]" : "text-[#a09888]"}`}>
        {label}
      </div>

      {/* 천간 십성 */}
      <div className="text-[10px] text-[#a09888] mb-1 h-3.5 leading-tight">
        {pillar.gan_sipsung}
      </div>

      {/* 천간 — 전통 격자 패턴 배경 */}
      <div className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold border ${ganStyle.bg} ${ganStyle.text} ${ganStyle.border}`}>
        <div className="absolute inset-0 pattern-lattice rounded-xl opacity-40" />
        <span className="relative">{pillar.gan}</span>
      </div>

      {/* 오행 라벨 */}
      <div className="flex items-center gap-0.5 my-1">
        <OhaengDot ohaeng={pillar.gan_ohaeng} />
        <span className="text-[9px] text-[#a09888]">{OHAENG_KR[pillar.gan_ohaeng]}</span>
      </div>

      {/* 지지 — 전통 격자 패턴 배경 */}
      <div className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl font-bold border ${jiStyle.bg} ${jiStyle.text} ${jiStyle.border}`}>
        <div className="absolute inset-0 pattern-lattice rounded-xl opacity-40" />
        <span className="relative">{pillar.ji}</span>
      </div>

      {/* 오행 라벨 */}
      <div className="flex items-center gap-0.5 mt-1 mb-1">
        <OhaengDot ohaeng={pillar.ji_ohaeng} />
        <span className="text-[9px] text-[#a09888]">{OHAENG_KR[pillar.ji_ohaeng]}</span>
      </div>

      {/* 지지 십성 */}
      <div className="text-[10px] text-[#a09888] h-3.5 leading-tight">
        {pillar.ji_sipsung}
      </div>

      {/* 장간 */}
      <div className="mt-2 space-y-0.5">
        {pillar.janggan.map((jg, i) => (
          <div key={i} className="text-[10px] text-[#a09888] text-center leading-tight">
            <span className="text-[#44403c] font-medium">{jg.gan}</span>
            <span className="text-[#d6d0c4] mx-0.5">/</span>
            <span>{jg.sipsung}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
