// 피부관리팁(Journal) posts: Markdown files in src/content/tips.
// A post goes live when its `date` (KST, YYYY-MM-DD) is today or earlier at build time.
// The deploy workflow rebuilds daily, so future-dated posts publish themselves.
export interface Faq { q: string; a: string }
export interface Source { text: string; url?: string }
export interface TipData {
  title: string; description: string; date: string; updated?: string; category: string;
  keywords?: string[]; cover: string; coverAlt: string; readMins?: number; order?: number;
  faq?: Faq[]; sources: Source[];
}
export interface Tip extends TipData { slug: string; Content: any; headings: { depth: number; slug: string; text: string }[] }

const files = import.meta.glob('../content/tips/*.md', { eager: true }) as Record<string, any>;

export function todayKST(): string {
  return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
}

export function getTips({ includeFuture = false } = {}): Tip[] {
  const today = todayKST();
  return Object.entries(files)
    .map(([path, m]) => ({ ...(m.frontmatter as TipData), slug: path.split('/').pop()!.replace(/\.md$/, ''), Content: m.Content, headings: m.getHeadings() }))
    .filter(t => includeFuture || t.date <= today)
    .sort((a, b) => b.date.localeCompare(a.date) || (b.order ?? 0) - (a.order ?? 0));
}

export const fmtDate = (d: string) => d.replace(/-/g, '. ') + '.';
