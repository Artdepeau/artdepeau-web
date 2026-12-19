// Full-text version of llms.txt for AI search and assistants: every program step, FAQ and Journal post.
import site from '../data/site.json';
import programs from '../data/programs.json';
import faq from '../data/faq.json';
import { getTips } from '../lib/tips';
const raw = import.meta.glob('../content/tips/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const body = (slug: string) => (Object.entries(raw).find(([p]) => p.endsWith(`/${slug}.md`))?.[1] ?? '').replace(/^---[\s\S]*?\n---\n/, '').trim();
export function GET() {
  const L = [];
  L.push(`# ${site.name} (${site.nameEn}) — 전체 안내`, '', `> ${site.description}`, '');
  L.push('## 기본 정보', `- 주소: ${site.address.full} (${site.address.landmark})`, `- 전화·예약: ${site.phone} (${site.contactLabel})`,
    ...site.hours.map(h => `- 영업시간 ${h.label}: ${h.open}–${h.close}`), `- ${site.hoursNote}`,
    `- ${site.ownerTitle}: ${site.owner} (피부관리 경력 ${site.experienceYears}년 이상)`, `- 편의: ${site.amenities.join(', ')}`, `- 공식 홈페이지: ${site.url}`, `- 네이버 플레이스: ${site.naverPlace}`, '');
  for (const c of programs) {
    L.push(`## ${c.name}`, c.intro, `이런 분께: ${c.for}`, '');
    for (const p of c.programs) {
      L.push(`### ${p.name}`, `URL: ${site.url}/programs/${c.slug}/${p.slug}`, `${p.desc}.`, `- 효과: ${p.effects.join(', ')}`, `- 관리 시간: ${p.time}`, `- 비용: ${p.priceText}`, '- 관리 과정:');
      p.steps.forEach((s, i) => L.push(`  ${i + 1}. ${s.t} — ${s.d}`));
      L.push('');
    }
    L.push(`### ${c.name} 자주 묻는 질문`, ...c.faq.map(f => `- Q. ${f.q}\n  A. ${f.a}`), '');
  }
  L.push('## 자주 묻는 질문', '');
  for (const g of faq) L.push(`### ${g.group}`, ...g.items.map(f => `- Q. ${f.q}\n  A. ${f.a}`), '');
  L.push('## 피부관리팁 (Journal)', '');
  for (const t of getTips()) {
    L.push(`### ${t.title}`, `URL: ${site.url}/tips/${t.slug} · ${t.date}`, '', body(t.slug), '');
    if (t.faq?.length) L.push('자주 묻는 질문', ...t.faq.map(f => `- Q. ${f.q}\n  A. ${f.a}`), '');
    if (t.sources?.length) L.push('참고 문헌', ...t.sources.map(s => `- ${s.text}${s.url ? ` ${s.url}` : ''}`), '');
  }
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
