"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

const papers = [
  {"title": "被忽略的注视：论阿城《棋王》中的同性目光", "course": "CHI1000 语文论文", "file": "qi-wang-lu-jingliang", "summary": "一篇关于阿城《棋王》的文学论文，围绕人物形象、棋局意象与作品中的精神张力展开讨论。"},
  {"title": "洞穴之影与AI生成知识：认知危险源于对表象的误认", "course": "GFN1000 与自然对话 · 阅读札记", "file": "cave-shadows-lu-jingliang", "summary": "从柏拉图的洞穴寓言出发，讨论 AI 生成的内容为何显得可信，以及我们何时会把对现实的间接呈现误当成现实本身。"},
  {"title": "黑箱证明算“解决”吗？——对 AI“核验即解决”立场的批判性分析", "course": "GFN1000 与自然对话 · 期末论文", "file": "black-box-proof-lu-jingliang", "summary": "一份证明通过了形式核验，却没有人理解其中的思路。数学难题就算解决了吗？本文借庞加莱对数学推理的论述，审视 Claude 对这一问题的回答。"},
];

export default function LiteratureWritingPage() {
  const { t } = useLocale();
  return <main className="min-h-screen bg-warmwhite px-6 pb-28 pt-32 md:px-16 lg:px-24"><div className="mx-auto max-w-4xl"><Link href="/academic/work" className="font-mono text-xs uppercase tracking-[0.24em] text-muted">← {t("academic.work")}</Link><header className="mt-14 border-b border-ink/15 pb-12"><p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">02 / {t("writing.literature")}</p><h1 className="mt-7 font-serif text-5xl leading-[1.04] tracking-normal text-ink md:text-8xl">{t("writing.literatureTitle")}</h1><p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{t("writing.literaturePageSummary")}</p></header>
    {papers.map((paper, index) => (
      <section key={paper.file} className="mt-16 border border-ink/15 bg-cream p-7 md:p-10"><div className="flex flex-wrap items-start justify-between gap-8"><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">{t("writing.paper")} / {String(index + 1).padStart(2, "0")}</p><h2 className="mt-5 font-serif text-4xl leading-tight text-ink md:text-5xl">{paper.title}</h2><p className="mt-4 text-muted">陆璟梁 · {paper.course}</p></div><a href={`/papers/${paper.file}.pdf`} download={`${paper.title}.pdf`} aria-label={`${t("writing.download")} · ${paper.title}`} className="inline-flex items-center gap-3 border-b border-ink pb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-accent">{t("writing.download")} <span aria-hidden="true">↓</span></a></div><p className="mt-8 max-w-2xl leading-relaxed text-muted">{paper.summary}</p></section>
    ))}
  </div></main>;
}
