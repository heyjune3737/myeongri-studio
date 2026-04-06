"use client";

import { useEffect, useRef, useState } from "react";

interface Section {
  id: string;
  title: string;
  content: string;
}

function parseMarkdownSections(markdown: string): Section[] {
  const lines = markdown.split("\n");
  const sections: Section[] = [];
  let current: Section | null = null;
  let contentLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) {
        current.content = contentLines.join("\n").trim();
        sections.push(current);
      }
      const title = line.replace("## ", "").trim();
      const id = `section-${sections.length}`;
      current = { id, title, content: "" };
      contentLines = [];
    } else if (current) {
      contentLines.push(line);
    }
  }
  if (current) {
    current.content = contentLines.join("\n").trim();
    sections.push(current);
  }

  return sections;
}

function renderParagraph(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/> \*(.+?)\*/g, '<blockquote><em>$1</em></blockquote>');
}

/* ── 동양 문양 구분선 ── */
function OrientalDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-10">
      <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#d6d0c4]" />
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[#c4a87a]">
        <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5Z" fill="currentColor" opacity="0.5" />
      </svg>
      <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#d6d0c4]" />
    </div>
  );
}

function SectionContent({ content }: { content: string }) {
  const paragraphs = content.split("\n\n").filter(Boolean);

  return (
    <div className="space-y-5">
      {paragraphs.map((p, i) => {
        const trimmed = p.trim();

        // 블록인용
        if (trimmed.startsWith("> ")) {
          const quoteText = trimmed
            .split("\n")
            .map((l) => l.replace(/^>\s?/, ""))
            .join("<br/>");
          return (
            <blockquote
              key={i}
              className="border-l-2 border-[#c4a87a] pl-5 py-3 my-6 text-[#78716c] italic bg-[#f0ece5]/50 rounded-r-lg"
              dangerouslySetInnerHTML={{ __html: renderParagraph(quoteText) }}
            />
          );
        }

        // 리스트
        if (trimmed.startsWith("- ")) {
          const items = trimmed.split("\n").filter((l) => l.startsWith("- "));
          return (
            <ul key={i} className="space-y-2 ml-1">
              {items.map((item, j) => (
                <li key={j} className="flex gap-2.5 text-[15px] leading-relaxed text-[#44403c]">
                  <span className="text-[#c4a87a] mt-1.5 flex-shrink-0 text-xs">&#9670;</span>
                  <span dangerouslySetInnerHTML={{ __html: renderParagraph(item.replace(/^- /, "")) }} />
                </li>
              ))}
            </ul>
          );
        }

        // 일반 단락
        return (
          <p
            key={i}
            className="text-[15px] leading-[1.9] text-[#44403c]"
            dangerouslySetInnerHTML={{ __html: renderParagraph(trimmed) }}
          />
        );
      })}
    </div>
  );
}

export default function AnalysisRenderer({ markdown }: { markdown: string }) {
  const sections = parseMarkdownSections(markdown);
  const [activeId, setActiveId] = useState(sections[0]?.id || "");
  const [tocOpen, setTocOpen] = useState(false);
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    sectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  function scrollToSection(id: string) {
    const el = sectionRefs.current.get(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setTocOpen(false);
    }
  }

  return (
    <div>
      {/* 플로팅 TOC 버튼 (모바일) */}
      <button
        onClick={() => setTocOpen(!tocOpen)}
        className="fixed bottom-20 right-5 z-50 w-11 h-11 bg-[#1c1917] text-[#c4a87a] rounded-full shadow-lg flex items-center justify-center hover:bg-[#292524] transition-colors lg:hidden"
        aria-label="목차"
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M4 6h16M4 12h16M4 18h10" />
        </svg>
      </button>

      {/* TOC 오버레이 (모바일) */}
      {tocOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setTocOpen(false)}>
          <div className="absolute inset-0 bg-black/30" />
          <div
            className="absolute bottom-0 left-0 right-0 bg-[#f7f5f2] rounded-t-2xl p-6 max-h-[60vh] overflow-y-auto border-t border-[#e8e2d8]"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-bold text-[#1c1917] mb-4 text-sm tracking-wider">목차</h4>
            <nav className="space-y-1">
              {sections.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm transition-colors ${
                    activeId === s.id
                      ? "bg-[#f5e8e6] text-[#9a3b3b] font-medium"
                      : "text-[#78716c] hover:bg-[#f0ece5]"
                  }`}
                >
                  <span className="text-[#c4a87a] mr-2 text-xs font-mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.title}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* 데스크탑 사이드 TOC */}
      <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 w-56 z-30">
        <nav className="bg-white/80 backdrop-blur rounded-xl border border-[#e8e2d8] p-3 shadow-sm">
          <h4 className="font-bold text-[#44403c] mb-2 text-xs px-2 tracking-wider">목차</h4>
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => scrollToSection(s.id)}
              className={`block w-full text-left py-1.5 px-2 rounded-lg text-xs transition-colors leading-snug ${
                activeId === s.id
                  ? "bg-[#f5e8e6] text-[#9a3b3b] font-medium"
                  : "text-[#a09888] hover:text-[#44403c] hover:bg-[#f0ece5]"
              }`}
            >
              <span className="text-[#c4a87a] mr-1 font-mono">{i + 1}.</span>
              {s.title.length > 18 ? s.title.slice(0, 18) + "..." : s.title}
            </button>
          ))}
        </nav>
      </div>

      {/* 섹션 렌더링 */}
      <div>
        {sections.map((section, i) => (
          <div key={section.id}>
            {/* 동양 문양 구분선 (첫 섹션 제외) */}
            {i > 0 && <OrientalDivider />}

            <section
              id={section.id}
              ref={(el) => { if (el) sectionRefs.current.set(section.id, el); }}
              className="scroll-mt-24"
            >
              <div className="flex items-start gap-3 mb-5">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#1c1917] text-[#c4a87a] flex items-center justify-center text-xs font-bold mt-0.5 font-mono">
                  {i + 1}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[#1c1917] leading-snug tracking-tight">
                  {section.title}
                </h2>
              </div>
              <div className="pl-10">
                <SectionContent content={section.content} />
              </div>
            </section>
          </div>
        ))}
      </div>
    </div>
  );
}
