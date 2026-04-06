"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const CITIES = [
  "서울", "부산", "인천", "대구", "대전", "광주", "울산", "세종",
  "수원", "청주", "천안", "전주", "목포", "포항", "창원", "제주",
  "춘천", "강릉", "여수", "김해", "안동", "속초",
];

export default function SajuForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [calType, setCalType] = useState<"solar" | "lunar">("solar");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const payload = {
      year: Number(form.get("year")),
      month: Number(form.get("month")),
      day: Number(form.get("day")),
      hour: Number(form.get("hour")),
      minute: Number(form.get("minute")),
      gender: form.get("gender") as string,
      name: (form.get("name") as string) || undefined,
      is_lunar: calType === "lunar",
      is_leap_month: form.get("is_leap_month") === "on",
      birth_city: (form.get("birth_city") as string) || undefined,
    };

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${API_URL}/api/v1/saju`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(`오류: ${err.detail}`);
        setLoading(false);
        return;
      }

      const data = await res.json();
      sessionStorage.setItem("saju_result", JSON.stringify(data));
      sessionStorage.setItem("saju_request", JSON.stringify(payload));
      router.push("/result");
    } catch {
      alert("서버 연결에 실패했습니다. 백엔드가 실행 중인지 확인해주세요.");
      setLoading(false);
    }
  }

  const radioClass = (checked: boolean) =>
    `text-center py-3 rounded-lg border cursor-pointer transition-all ${
      checked
        ? "bg-[#1c1917] text-white border-[#1c1917]"
        : "border-[#d6d0c4] text-[#44403c] hover:border-[#9a3b3b]/40"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 이름 */}
      <div>
        <label className="block text-sm font-medium text-[#44403c] mb-1">
          이름 <span className="text-[#a09888]">(선택)</span>
        </label>
        <input
          name="name"
          type="text"
          placeholder="홍길동"
          className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917] placeholder:text-[#c4b9a8]"
        />
      </div>

      {/* 성별 */}
      <div>
        <label className="block text-sm font-medium text-[#44403c] mb-2">성별</label>
        <div className="flex gap-4">
          {(["남", "여"] as const).map((g) => (
            <label key={g} className="flex-1">
              <input type="radio" name="gender" value={g} required className="peer hidden" />
              <div className={`text-center py-3 rounded-lg border cursor-pointer transition-all peer-checked:bg-[#1c1917] peer-checked:text-white peer-checked:border-[#1c1917] border-[#d6d0c4] text-[#44403c] hover:border-[#9a3b3b]/40`}>
                {g === "남" ? "남성" : "여성"}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* 양력/음력 */}
      <div>
        <label className="block text-sm font-medium text-[#44403c] mb-2">달력</label>
        <div className="flex gap-4">
          {([["solar", "양력"], ["lunar", "음력"]] as const).map(([val, label]) => (
            <label key={val} className="flex-1">
              <input
                type="radio"
                checked={calType === val}
                onChange={() => setCalType(val as "solar" | "lunar")}
                className="peer hidden"
              />
              <div className={`text-center py-3 rounded-lg border cursor-pointer transition-all peer-checked:bg-[#1c1917] peer-checked:text-white peer-checked:border-[#1c1917] border-[#d6d0c4] text-[#44403c] hover:border-[#9a3b3b]/40`}>
                {label}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* 생년월일 */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium text-[#44403c] mb-1">년</label>
          <input
            name="year"
            type="number"
            required
            min={1900}
            max={2100}
            placeholder="2000"
            className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917] placeholder:text-[#c4b9a8]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#44403c] mb-1">월</label>
          <select name="month" required className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917]">
            <option value="">선택</option>
            {Array.from({ length: 12 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}월</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#44403c] mb-1">일</label>
          <select name="day" required className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917]">
            <option value="">선택</option>
            {Array.from({ length: 31 }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}일</option>
            ))}
          </select>
        </div>
      </div>

      {/* 시간 */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-[#44403c] mb-1">시</label>
          <select name="hour" required className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917]">
            <option value="">선택</option>
            {Array.from({ length: 24 }, (_, i) => (
              <option key={i} value={i}>{String(i).padStart(2, "0")}시</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#44403c] mb-1">분</label>
          <select name="minute" className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917]">
            {[0, 10, 20, 30, 40, 50].map((m) => (
              <option key={m} value={m}>{String(m).padStart(2, "0")}분</option>
            ))}
          </select>
        </div>
      </div>

      {/* 음력 윤달 */}
      {calType === "lunar" && (
        <label className="flex items-center gap-2 text-sm text-[#44403c]">
          <input
            name="is_leap_month"
            type="checkbox"
            className="w-4 h-4 rounded border-[#d6d0c4] text-[#9a3b3b] focus:ring-[#9a3b3b]"
          />
          윤달
        </label>
      )}

      {/* 출생지 */}
      <div>
        <label className="block text-sm font-medium text-[#44403c] mb-1">
          출생 도시 <span className="text-[#a09888]">(선택, 시간 보정용)</span>
        </label>
        <select name="birth_city" className="w-full px-4 py-3 rounded-lg border border-[#d6d0c4] bg-white text-[#1c1917]">
          <option value="">서울 (기본)</option>
          {CITIES.filter((c) => c !== "서울").map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* 제출 */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl bg-[#9a3b3b] text-white font-bold text-lg hover:bg-[#7a2e2e] disabled:bg-[#d6d0c4] disabled:cursor-not-allowed transition-colors"
      >
        {loading ? "계산 중..." : "사주 분석하기"}
      </button>
    </form>
  );
}
