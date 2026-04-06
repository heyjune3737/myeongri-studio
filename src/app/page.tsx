import SajuForm from "@/components/SajuForm";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col">
      {/* 헤더 */}
      <header className="bg-white/60 backdrop-blur border-b border-[#e8e2d8] px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1c1917] rounded-lg flex items-center justify-center">
              <span className="text-[#c4a87a] text-xs font-bold tracking-tight">命</span>
            </div>
            <span className="text-sm font-bold text-[#1c1917] tracking-wide">명리스튜디오</span>
          </div>
          <Link
            href="/sample"
            className="text-xs text-[#9a3b3b] hover:text-[#6b2626] font-medium transition-colors"
          >
            샘플 보기 &rarr;
          </Link>
        </div>
      </header>

      {/* 히어로 */}
      <section className="bg-gradient-to-b from-[#f0ece5] to-[#f7f5f2] px-4 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center">
        {/* 동양 문양 장식 */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="block w-8 h-px bg-[#c4a87a]" />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#c4a87a]">
            <path d="M8 0L10 6L16 8L10 10L8 16L6 10L0 8L6 6Z" fill="currentColor" opacity="0.6" />
          </svg>
          <span className="block w-8 h-px bg-[#c4a87a]" />
        </div>

        <p className="text-xs text-[#9a3b3b] font-medium tracking-[0.2em] uppercase mb-3">
          AI 사주명리 분석
        </p>
        <h1 className="text-2xl sm:text-[2rem] font-bold text-[#1c1917] mb-4 leading-tight tracking-tight">
          8,000자의 깊이로<br />당신의 사주를 읽다
        </h1>
        <p className="text-sm text-[#78716c] max-w-md mx-auto leading-relaxed">
          천간지지, 십성, 대운, 신살까지<br className="sm:hidden" />
          만세력 정밀 계산 기반의 AI 분석
        </p>
      </section>

      {/* 입력 폼 */}
      <section className="flex-1 px-4 -mt-4 pb-12">
        <div className="w-full max-w-lg mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-[#e8e2d8] p-6 sm:p-8">
            <SajuForm />
          </div>

          {/* 신뢰 요소 */}
          <div className="flex items-center justify-center gap-6 mt-8 text-[11px] text-[#a09888] tracking-wide">
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
                <path d="M4 6L5.5 7.5L8 4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              Stateless 격리 분석
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1" />
                <path d="M4 6L5.5 7.5L8 4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
              </svg>
              만세력 정밀 계산
            </span>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#f0ece5] border-t border-[#e8e2d8] px-4 py-5 text-center text-[11px] text-[#a09888]">
        <p>명리스튜디오 | 사업자등록번호 160-60-00835 | 대표 이준호</p>
        <p className="mt-1">본 서비스는 참고용이며, 전문 상담을 대체하지 않습니다.</p>
      </footer>
    </main>
  );
}
