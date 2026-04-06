"use client";

interface ShareCardProps {
  name: string;
  summary: string;
  ohaengCount: Record<string, number>;
  dayGan: string;
  dayJi: string;
  dayGanOhaeng: string;
}

const OHAENG_KR: Record<string, string> = {
  "\u6728": "목", "\u706B": "화", "\u571F": "토", "\u91D1": "금", "\u6C34": "수",
};

const DAY_GAN_TITLE: Record<string, string> = {
  "\u7532": "큰 나무처럼 곧은 사람",
  "\u4E59": "덩굴처럼 유연한 사람",
  "\u4E19": "태양처럼 뜨거운 사람",
  "\u4E01": "촛불처럼 따뜻한 사람",
  "\u620A": "산처럼 묵직한 사람",
  "\u5DF1": "옥토처럼 기름진 사람",
  "\u5E9A": "바위처럼 단단한 사람",
  "\u8F9B": "보석처럼 빛나는 사람",
  "\u58EC": "바다처럼 깊은 사람",
  "\u7678": "빗물처럼 섬세한 사람",
};

export default function ShareCard({
  name,
  summary,
  ohaengCount,
  dayGan,
  dayJi,
}: ShareCardProps) {
  const title = DAY_GAN_TITLE[dayGan] || "특별한 사람";
  const maxOhaeng = Object.entries(ohaengCount).reduce(
    (a, b) => (b[1] > a[1] ? b : a),
    ["", 0] as [string, number]
  );

  return (
    <div className="relative bg-gradient-to-br from-[#1c1917] via-[#292524] to-[#1c1917] rounded-2xl p-7 text-white overflow-hidden">
      {/* 구름 문양 배경 */}
      <div className="absolute inset-0 pattern-cloud opacity-100" />
      {/* 금색 코너 장식 */}
      <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-[#c4a87a]/30" />
      <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-[#c4a87a]/30" />
      <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-[#c4a87a]/30" />
      <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-[#c4a87a]/30" />

      {/* 로고 */}
      <div className="text-[11px] text-[#c4a87a] font-medium mb-5 relative tracking-widest">
        명리스튜디오
      </div>

      {/* 메인 */}
      <div className="relative">
        <p className="text-[#a09888] text-sm mb-1">{name} 님은</p>
        <h3 className="text-xl font-bold mb-4 leading-tight text-[#f7f5f2]">{title}</h3>

        {/* 일주 */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex gap-1.5">
            <div className="w-11 h-11 bg-[#9a3b3b]/20 border border-[#9a3b3b]/40 rounded-lg flex items-center justify-center text-lg font-bold text-[#e8c4c0]">
              {dayGan}
            </div>
            <div className="w-11 h-11 bg-[#9a3b3b]/20 border border-[#9a3b3b]/40 rounded-lg flex items-center justify-center text-lg font-bold text-[#e8c4c0]">
              {dayJi}
            </div>
          </div>
          <div className="text-sm text-[#a09888] tracking-wide font-mono">
            {summary}
          </div>
        </div>

        {/* 오행 미니 */}
        <div className="flex gap-2 mb-2">
          {Object.entries(ohaengCount).map(([oh, cnt]) => (
            <div
              key={oh}
              className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs ${
                cnt === 0
                  ? "bg-white/5 text-[#78716c]"
                  : oh === maxOhaeng[0]
                    ? "bg-[#c4a87a]/20 text-[#c4a87a] font-bold"
                    : "bg-white/8 text-[#a09888]"
              }`}
            >
              <span className="font-medium">{OHAENG_KR[oh]}</span>
              <span>{cnt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 하단 */}
      <div className="mt-5 pt-3 border-t border-[#c4a87a]/15 flex items-center justify-between relative">
        <span className="text-[11px] text-[#78716c]">AI 사주 분석</span>
        <span className="text-[11px] text-[#c4a87a] font-medium tracking-wider">myeongri.studio</span>
      </div>
    </div>
  );
}
