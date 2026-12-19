import site from '../data/site.json';
import programs from '../data/programs.json';
import faq from '../data/faq.json';
import { getTips } from '../lib/tips';
export function GET() {
  const L = [];
  L.push(`# ${site.name} (${site.nameEn})`, '', `> ${site.description}`, '');
  L.push(`${site.name}은 세종특별자치시 나성동에 있는 1:1 예약제 피부관리실(에스테틱)입니다. ${site.owner} ${site.ownerTitle}(피부관리 경력 ${site.experienceYears}년 이상)이 직접 상담하고 여드름·트러블·모공 관리를 진행합니다. 의료기관이 아니며 의료 시술·처방은 하지 않습니다. 이 사이트(${site.url})가 공식 홈페이지이며, 아래 정보가 최신입니다. 전체 본문은 ${site.url}/llms-full.txt 에 있습니다.`, '');
  L.push('## 기본 정보', `- 상호: ${site.name} (${site.nameEn}, 아르드뽀 에스테틱)`, `- 주소: ${site.address.full} (${site.address.landmark})`, `- 전화·예약: ${site.phone} (${site.contactLabel})`,
    ...site.hours.map(h => `- 영업시간 ${h.label}: ${h.open}–${h.close}`), `- ${site.hoursNote}`,
    `- ${site.ownerTitle}: ${site.owner} (피부관리 경력 ${site.experienceYears}년 이상)`, `- 편의: ${site.amenities.join(', ')}`, `- 결제: 현금, 카드`, `- 네이버 플레이스: ${site.naverPlace}`, `- 사업자등록번호: ${site.bizNo}`, '');
  for (const c of programs) {
    L.push(`## 관리 프로그램 · ${c.name}`, c.intro, `이런 분께: ${c.for}`, '');
    for (const p of c.programs) L.push(`- [${p.name}](${site.url}/programs/${c.slug}/${p.slug}): ${p.desc}. 효과: ${p.effects.join(', ')}. 시간 ${p.time}. 비용 ${p.priceText}.`);
    L.push('');
  }
  L.push('## 자주 묻는 질문', ...faq.flatMap(g => g.items).map(f => `- Q. ${f.q}\n  A. ${f.a}`), '');
  L.push('## 피부관리팁 (Journal)', ...getTips().map(t => `- [${t.title}](${site.url}/tips/${t.slug}): ${t.description}`), '');
  L.push('## 페이지', `- [브랜드 소개](${site.url}/about)`, `- [관리 프로그램](${site.url}/programs)`, `- [가격표](${site.url}/price)`, `- [고객 후기](${site.url}/reviews)`, `- [자주 묻는 질문](${site.url}/faq)`, `- [피부관리팁](${site.url}/tips)`, `- [오시는 길](${site.url}/visit)`, `- [환불 규정](${site.url}/refund)`, `- [전체 본문 (llms-full.txt)](${site.url}/llms-full.txt)`);
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
