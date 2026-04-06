"use client";

interface DaeunItem {
  age: number;
  ganji: string;
  gan: string;
  ji: string;
}

const CURRENT_YEAR = 2026;

export default function DaeunDisplay({
  list,
  birthYear,
}: {
  list: DaeunItem[];
  birthYear?: number;
}) {
  const currentAge = birthYear ? CURRENT_YEAR - birthYear + 1 : undefined;

  return (
    <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
      {list.map((d) => {
        const isCurrent =
          currentAge !== undefined &&
          currentAge >= d.age &&
          (list.find((n) => n.age > d.age)
            ? currentAge < list.find((n) => n.age > d.age)!.age
            : true);

        return (
          <div
            key={d.age}
            className={`flex-shrink-0 flex flex-col items-center gap-0.5 px-2.5 py-2 rounded-xl transition-all ${
              isCurrent
                ? "bg-[#f5e8e6] border-2 border-[#9a3b3b]/30 shadow-sm"
                : "bg-[#f0ece5] border border-[#e8e2d8]"
            }`}
          >
            <span className={`text-[10px] font-medium ${isCurrent ? "text-[#9a3b3b]" : "text-[#a09888]"}`}>
              {d.age}세
            </span>
            <span className={`text-base font-bold ${isCurrent ? "text-[#6b2626]" : "text-[#44403c]"}`}>
              {d.gan}
            </span>
            <span className={`text-base font-bold ${isCurrent ? "text-[#6b2626]" : "text-[#44403c]"}`}>
              {d.ji}
            </span>
            {isCurrent && (
              <span className="text-[9px] text-[#9a3b3b] font-medium mt-0.5">
                현재
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
