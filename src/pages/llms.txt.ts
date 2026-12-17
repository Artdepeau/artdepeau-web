import site from '../data/site.json';
import programs from '../data/programs.json';
import { getTips } from '../lib/tips';
export function GET() {
  const L = [];
  L.push(`# ${site.name} (${site.nameEn})`, '', `> ${site.description}`, '');
  L.push('## 기본 정보', `- 주소: ${site.address.full} (${site.address.landmark})`, `- 전화: ${site.phone}`,
    ...site.hours.map(h => `- 영업시간 ${h.label}: ${h.open}–${h.close}`), `- ${site.hoursNote}`,
    `- ${site.ownerTitle}: ${site.owner} (피부관리 경력 ${site.experienceYears}년 이상)`, `- 예약·문의: ${site.contactLabel} ${site.phone}`, `- 편의: ${site.amenities.join(', ')}`, `- 네이버 플레이스: ${site.naverPlace}`, '');
  for (const c of programs) {
    L.push(`## ${c.name}`, c.intro, '');
    for (const p of c.programs) L.push(`- [${p.name}](${site.url}/programs/${c.slug}/${p.slug}): ${p.desc}. 효과: ${p.effects.join(', ')}. 시간 ${p.time}. 비용 ${p.priceText}.`);
    L.push('');
  }
  L.push('## 피부관리팁 (Journal)', ...getTips().map(t => `- [${t.title}](${site.url}/tips/${t.slug}): ${t.description}`), '');
  L.push('## 페이지', `- [피부관리팁](${site.url}/tips)`, `- [가격표](${site.url}/price)`, `- [오시는 길](${site.url}/visit)`, `- [환불 규정](${site.url}/refund)`);
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
