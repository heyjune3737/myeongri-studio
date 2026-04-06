"use client";

const OHAENG_META: {
  key: string;
  label: string;
  kr: string;
  bar: string;
  text: string;
  bg: string;
}[] = [
  { key: "\u6728", label: "木", kr: "목", bar: "bg-[#5a8a6a]", text: "text-[#3d6b4f]", bg: "bg-[#e8f0e8]" },
  { key: "\u706B", label: "火", kr: "화", bar: "bg-[#b05050]", text: "text-[#9a3b3b]", bg: "bg-[#f5e8e6]" },
  { key: "\u571F", label: "土", kr: "토", bar: "bg-[#a08840]", text: "text-[#8b7335]", bg: "bg-[#f2eddf]" },
  { key: "\u91D1", label: "金", kr: "금", bar: "bg-[#7a7a7a]", text: "text-[#5c5c5c]", bg: "bg-[#ecedef]" },
  { key: "\u6C34", label: "水", kr: "수", bar: "bg-[#4a6a8e]", text: "text-[#2c4a6e]", bg: "bg-[#e6ecf2]" },
];

export default function OhaengChart({
  counts,
}: {
  counts: Record<string, number>;
}) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const maxCount = Math.max(...Object.values(counts), 1);

  return (
    <div className="space-y-3">
      {OHAENG_META.map((meta) => {
        const count = counts[meta.key] || 0;
        const pct = (count / maxCount) * 100;
        const isZero = count === 0;
        const isMax = count === maxCount && count > 0;

        return (
          <div key={meta.key} className="flex items-center gap-3">
            <div className={`w-10 text-center py-0.5 rounded text-xs font-bold ${meta.bg} ${meta.text}`}>
              {meta.label}
            </div>
            <div className="flex-1 h-6 bg-[#f0ece5] rounded overflow-hidden relative">
              <div
                className={`h-full ${meta.bar} rounded transition-all duration-700 ease-out`}
                style={{ width: `${Math.max(pct, 3)}%` }}
              />
              {isZero && (
                <span className="absolute inset-0 flex items-center justify-center text-[10px] text-[#c4b9a8]">
                  없음
                </span>
              )}
            </div>
            <div className={`w-6 text-right text-sm font-bold ${isMax ? meta.text : isZero ? "text-[#d6d0c4]" : "text-[#78716c]"}`}>
              {count}
            </div>
          </div>
        );
      })}
      <p className="text-[11px] text-[#a09888] text-right mt-1">
        총 {total}자 중 분포
      </p>
    </div>
  );
}
