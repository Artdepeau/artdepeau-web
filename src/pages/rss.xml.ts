import site from '../data/site.json';
import programs from '../data/programs.json';
import { getTips } from '../lib/tips';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const date = new Date('2026-12-15T00:00:00+09:00').toUTCString();
  const items = [
    { t: '아르드뽀에스테틱 소개', u: '/about', d: site.description },
    { t: '관리 프로그램 전체', u: '/programs', d: '여드름·트러블·모공 관리 8가지 프로그램' },
    { t: '가격 안내', u: '/price', d: '전 프로그램 관리 시간과 비용' },
    { t: '오시는 길 · 영업시간', u: '/visit', d: `${site.address.full}. 평일 10:00–22:00, 토 08:30–16:00` },
    ...programs.flatMap(c => [{ t: `세종 ${c.name}`, u: `/programs/${c.slug}`, d: c.intro }, ...c.programs.map(p => ({ t: `${p.name} – ${c.name}`, u: `/programs/${c.slug}/${p.slug}`, d: `${p.desc}. ${p.effects.join(', ')}. ${p.time}, ${p.priceText}.` }))]),
  ];
  const tips = getTips().map(t => `<item><title>${esc(t.title)}</title><link>${site.url}/tips/${t.slug}</link><guid>${site.url}/tips/${t.slug}</guid><description>${esc(t.description)}</description><category>${esc(t.category)}</category><pubDate>${new Date(`${t.date}T09:00:00+09:00`).toUTCString()}</pubDate></item>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${esc(site.name)}</title><link>${site.url}</link><description>${esc(site.description)}</description><language>ko</language><lastBuildDate>${date}</lastBuildDate>
${tips.join('\n')}
${items.map(i => `<item><title>${esc(i.t)}</title><link>${site.url}${i.u}</link><guid>${site.url}${i.u}</guid><description>${esc(i.d)}</description><pubDate>${date}</pubDate></item>`).join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
