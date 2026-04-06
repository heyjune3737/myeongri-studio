"use client";

import { useState } from "react";
import PillarDisplay from "@/components/PillarDisplay";
import OhaengChart from "@/components/OhaengChart";
import DaeunDisplay from "@/components/DaeunDisplay";
import ShareCard from "@/components/ShareCard";
import AnalysisRenderer from "@/components/AnalysisRenderer";
import { SAMPLE_SAJU, SAMPLE_ANALYSIS } from "@/data/sampleData";

export default function SamplePage() {
  const [showData, setShowData] = useState(false);
  const data = SAMPLE_SAJU;
  const name = data.input.name || "사용자";
  const birthYear = parseInt(data.input.birth_date.split("-")[0], 10);

  return (
    <main className="flex-1 flex flex-col bg-[#f7f5f2]">
      {/* ── 헤더 ── */}
      <header className="sticky top-0 z-20 bg-white/70 backdrop-blur border-b border-[#e8e2d8] px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1c1917] rounded-lg flex items-center justify-center">
              <span className="text-[#c4a87a] text-xs font-bold tracking-tight">命</span>
            </div>
            <span className="text-sm font-bold text-[#1c1917] tracking-wide">명리스튜디오</span>
          </div>
          <span className="text-[10px] bg-[#f0ece5] text-[#9a3b3b] px-2.5 py-1 rounded-full font-medium tracking-wider border border-[#e8e2d8]">
            SAMPLE
          </span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto w-full">
        {/* ── 히어로 영역 ── */}
        <section className="px-4 pt-10 pb-8">
          <div className="text-center mb-8">
            {/* 동양 문양 */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="block w-10 h-px bg-gradient-to-r from-transparent to-[#c4a87a]" />
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="text-[#c4a87a]">
                <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="currentColor" opacity="0.5" />
              </svg>
              <span className="block w-10 h-px bg-gradient-to-l from-transparent to-[#c4a87a]" />
            </div>

            <p className="text-xs text-[#9a3b3b] font-medium tracking-[0.2em] mb-2">
              AI 사주 분석
            </p>
            <h1 className="text-2xl sm:text-[1.75rem] font-bold text-[#1c1917] mb-3 tracking-tight">
              {name} 님의 사주 해설
            </h1>
            <p className="text-sm text-[#a09888] tracking-wide">
              {data.input.birth_date} {data.input.birth_time} ({data.input.gender === "여" ? "여성" : "남성"}) / {data.input.birth_city}
            </p>
          </div>

          {/* SNS 공유 카드 */}
          <ShareCard
            name={name}
            summary={data.summary}
            ohaengCount={data.ohaeng_count}
            dayGan={data.day_pillar.gan}
            dayJi={data.day_pillar.ji}
            dayGanOhaeng={data.day_pillar.gan_ohaeng}
          />

          <div className="flex justify-center mt-4">
            <button className="text-xs text-[#a09888] hover:text-[#9a3b3b] flex items-center gap-1.5 transition-colors tracking-wide">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              카드 공유하기
            </button>
          </div>
        </section>

        {/* ── 사주 데이터 토글 ── */}
        <section className="px-4 mb-8">
          <button
            onClick={() => setShowData(!showData)}
            className="w-full flex items-center justify-between bg-white rounded-2xl border border-[#e8e2d8] px-5 py-4 hover:bg-[#faf9f7] transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg font-bold text-[#1c1917] font-mono tracking-wider">{data.summary}</span>
            </div>
            <svg
              className={`w-4 h-4 text-[#a09888] transition-transform ${showData ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showData && (
            <div className="mt-3 space-y-4">
              {/* 사주 4주 */}
              <div className="bg-white rounded-2xl border border-[#e8e2d8] p-6">
                <div className="grid grid-cols-4 gap-3 sm:gap-5">
                  {(
                    [
                      ["시주", data.hour_pillar, false],
                      ["일주", data.day_pillar, true],
                      ["월주", data.month_pillar, false],
                      ["연주", data.year_pillar, false],
                    ] as const
                  ).map(([label, pillar, highlight]) => (
                    <PillarDisplay
                      key={label}
                      label={label}
                      pillar={pillar}
                      highlight={highlight as boolean}
                    />
                  ))}
                </div>
              </div>

              {/* 오행 분포 */}
              <div className="bg-white rounded-2xl border border-[#e8e2d8] p-6">
                <h3 className="text-sm font-bold text-[#44403c] mb-4 tracking-wider">오행 분포</h3>
                <OhaengChart counts={data.ohaeng_count} />
              </div>

              {/* 대운 */}
              <div className="bg-white rounded-2xl border border-[#e8e2d8] p-6">
                <h3 className="text-sm font-bold text-[#44403c] mb-1 tracking-wider">대운</h3>
                <p className="text-xs text-[#a09888] mb-4">
                  {data.daeun.direction} / {data.daeun.start_age}세 시작
                </p>
                <DaeunDisplay list={data.daeun.list} birthYear={birthYear} />
              </div>

              {/* 형충합 + 신살 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.relations.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#e8e2d8] p-6">
                    <h3 className="text-sm font-bold text-[#44403c] mb-4 tracking-wider">형충합</h3>
                    <div className="space-y-2">
                      {data.relations.map((rel, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded bg-[#f0ece5] text-[#78716c] font-medium flex-shrink-0 border border-[#e8e2d8]">
                            {rel.type}
                          </span>
                          <span className="text-[#44403c]">{rel.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {data.sinsal.list.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#e8e2d8] p-6">
                    <h3 className="text-sm font-bold text-[#44403c] mb-4 tracking-wider">신살</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {data.sinsal.list.map((s, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-full bg-[#f5e8e6] text-[#9a3b3b] text-xs font-medium border border-[#e0c4c0]"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#a09888]">
                      공망: {data.sinsal.gongmang.join(", ")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ── 동양 문양 구분선 ── */}
        <div className="mx-4 mb-10">
          <div className="flex items-center justify-center gap-3">
            <span className="block flex-1 h-px bg-gradient-to-r from-transparent to-[#d6d0c4]" />
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#c4a87a] flex-shrink-0">
              <path d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6Z" fill="currentColor" opacity="0.4" />
            </svg>
            <span className="block flex-1 h-px bg-gradient-to-l from-transparent to-[#d6d0c4]" />
          </div>
        </div>

        {/* ── 분석 텍스트 ── */}
        <section className="px-4 pb-24">
          <AnalysisRenderer markdown={SAMPLE_ANALYSIS} />
        </section>

        {/* ── CTA ── */}
        <section className="sticky bottom-0 bg-white/90 backdrop-blur border-t border-[#e8e2d8] px-4 py-4">
          <div className="max-w-2xl mx-auto flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-[#a09888] mb-0.5">이것은 샘플입니다</p>
              <p className="text-sm font-bold text-[#1c1917]">나만의 사주 분석 받기</p>
            </div>
            <a
              href="/"
              className="flex-shrink-0 px-7 py-3 bg-[#9a3b3b] text-white rounded-xl font-bold text-sm hover:bg-[#7a2e2e] transition-colors tracking-wide"
            >
              분석하기
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
