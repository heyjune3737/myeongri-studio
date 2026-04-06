"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PillarDisplay from "@/components/PillarDisplay";
import OhaengChart from "@/components/OhaengChart";
import DaeunDisplay from "@/components/DaeunDisplay";

interface SajuResult {
  input: {
    name: string | null;
    gender: string;
    birth_date: string;
    birth_time: string;
    birth_city: string;
  };
  correction: {
    corrected_datetime: string;
    dst_applied: boolean;
    lon_offset_min: number;
  };
  year_pillar: PillarData;
  month_pillar: PillarData & { month_num: number; jeolgi: string };
  day_pillar: PillarData;
  hour_pillar: PillarData & { is_night_jasi: boolean };
  summary: string;
  ohaeng_count: Record<string, number>;
  daeun: {
    direction: string;
    start_age: number;
    list: { age: number; ganji: string; gan: string; ji: string }[];
  };
  relations: { type: string; detail: string; positions: string }[];
  sinsal: {
    gongmang: string[];
    list: { name: string; target: string; position: string }[];
  };
}

interface PillarData {
  ganji: string;
  ganji_kr: string;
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

const OHAENG_COLOR: Record<string, string> = {
  "\u6728": "text-green-600 bg-green-50",
  "\u706B": "text-red-600 bg-red-50",
  "\u571F": "text-yellow-700 bg-yellow-50",
  "\u91D1": "text-gray-600 bg-gray-100",
  "\u6C34": "text-blue-600 bg-blue-50",
};

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<SajuResult | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("saju_result");
    if (!stored) {
      router.push("/");
      return;
    }
    setResult(JSON.parse(stored));
  }, [router]);

  if (!result) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-stone-400">로딩 중...</div>
      </div>
    );
  }

  const name = result.input.name || "사용자";

  return (
    <main className="flex-1 flex flex-col">
      {/* 헤더 */}
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-sm text-violet-600 hover:text-violet-800"
          >
            &larr; 다시 분석하기
          </button>
          <h1 className="text-lg font-bold text-stone-900">명리스튜디오</h1>
          <div className="w-20" />
        </div>
      </header>

      <div className="max-w-3xl mx-auto w-full px-6 py-8 space-y-8">
        {/* 기본 정보 */}
        <section className="text-center">
          <h2 className="text-2xl font-bold mb-1">{name} 님의 사주</h2>
          <p className="text-sm text-stone-500">
            {result.input.birth_date} {result.input.birth_time} ({result.input.birth_city})
            {result.correction.lon_offset_min !== 0 && (
              <span className="ml-2 text-xs text-stone-400">
                보정: {result.correction.corrected_datetime}
              </span>
            )}
          </p>
        </section>

        {/* 사주 4주 */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <h3 className="text-center text-lg font-bold mb-6">
            {result.summary}
          </h3>
          <div className="grid grid-cols-4 gap-4">
            {(
              [
                ["시주", result.hour_pillar],
                ["일주", result.day_pillar],
                ["월주", result.month_pillar],
                ["연주", result.year_pillar],
              ] as const
            ).map(([label, pillar]) => (
              <PillarDisplay
                key={label}
                label={label}
                pillar={pillar as PillarData}
              />
            ))}
          </div>
        </section>

        {/* 오행 분포 */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <h3 className="font-bold mb-4">오행 분포</h3>
          <OhaengChart counts={result.ohaeng_count} />
        </section>

        {/* 대운 */}
        <section className="bg-white rounded-2xl border border-stone-200 p-6">
          <h3 className="font-bold mb-4">
            대운 ({result.daeun.direction} / {result.daeun.start_age}세 시작)
          </h3>
          <DaeunDisplay list={result.daeun.list} />
        </section>

        {/* 형충합 */}
        {result.relations.length > 0 && (
          <section className="bg-white rounded-2xl border border-stone-200 p-6">
            <h3 className="font-bold mb-4">형충합</h3>
            <div className="space-y-2">
              {result.relations.map((rel, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="px-2 py-1 rounded bg-stone-100 text-stone-600 font-medium text-xs">
                    {rel.type}
                  </span>
                  <span>{rel.detail}</span>
                  {rel.positions && (
                    <span className="text-stone-400">({rel.positions})</span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 신살 */}
        {result.sinsal.list.length > 0 && (
          <section className="bg-white rounded-2xl border border-stone-200 p-6">
            <h3 className="font-bold mb-4">신살</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {result.sinsal.list.map((s, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-sm"
                >
                  {s.name}
                  <span className="text-violet-400 ml-1 text-xs">
                    {s.target}({s.position})
                  </span>
                </span>
              ))}
            </div>
            <p className="text-xs text-stone-400">
              공망: {result.sinsal.gongmang.join(", ")}
            </p>
          </section>
        )}
      </div>

      {/* 푸터 */}
      <footer className="bg-white border-t border-stone-200 px-6 py-4 text-center text-xs text-stone-400">
        명리스튜디오 | 사업자등록번호 160-60-00835
      </footer>
    </main>
  );
}
