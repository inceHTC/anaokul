import fs from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import { cache } from "react";
import { z } from "zod";
import { routing, type Locale } from "@/i18n/routing";
import { mdxComponents } from "@/components/blog/mdx-components";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

export const frontmatterSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date().optional(),
  tags: z.array(z.string().min(1)).min(1),
  cover: z.string().min(1),
  draft: z.boolean().default(false),
});

export type PostMeta = z.infer<typeof frontmatterSchema> & {
  slug: string;
  /** İçeriğin gerçekte yazıldığı dil (yedeğe düşüldüyse varsayılan dil) */
  contentLocale: Locale;
  isFallback: boolean;
  readingTime: number;
};

/** Markdown işaretlerini ayıklayıp kelime sayar; en az 1 dakika döner. */
export function readingTimeMinutes(markdown: string): number {
  const text = markdown
    .replace(/^---[\s\S]*?---/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()!-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

async function readSource(locale: Locale, slug: string) {
  try {
    return await fs.readFile(
      path.join(BLOG_DIR, locale, `${slug}.mdx`),
      "utf8",
    );
  } catch {
    return null;
  }
}

/** Tüm dillerdeki dosya adlarının birleşimi: bir yazı tek dilde olsa da listelenir. */
const listSlugs = cache(async (): Promise<string[]> => {
  const slugs = new Set<string>();
  for (const locale of routing.locales) {
    const dir = path.join(BLOG_DIR, locale);
    const files = await fs.readdir(dir).catch(() => [] as string[]);
    for (const f of files)
      if (f.endsWith(".mdx")) slugs.add(f.replace(/\.mdx$/, ""));
  }
  return [...slugs];
});

/**
 * Bir yazıyı derler. İstenen dilde yoksa varsayılan dile (Türkçe) düşer;
 * hiçbir dilde yoksa null döner. Ön bilgi şemaya uymazsa build durur.
 */
export const getPost = cache(async (locale: Locale, slug: string) => {
  let contentLocale = locale;
  let source = await readSource(locale, slug);
  if (source === null && locale !== routing.defaultLocale) {
    contentLocale = routing.defaultLocale;
    source = await readSource(contentLocale, slug);
  }
  if (source === null) return null;

  const { content, frontmatter } = await compileMDX<Record<string, unknown>>({
    source,
    options: { parseFrontmatter: true },
    components: mdxComponents,
  });

  const parsed = frontmatterSchema.safeParse(frontmatter);
  if (!parsed.success) {
    const fields = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    throw new Error(
      `Blog ön bilgisi geçersiz (${contentLocale}/${slug}.mdx): ${fields}`,
    );
  }

  const meta: PostMeta = {
    ...parsed.data,
    slug,
    contentLocale,
    isFallback: contentLocale !== locale,
    readingTime: readingTimeMinutes(source),
  };
  return { meta, content };
});

const showDrafts = process.env.NODE_ENV !== "production";

/** Yayındaki yazılar, en yeniden eskiye. */
export const getAllPosts = cache(
  async (locale: Locale): Promise<PostMeta[]> => {
    const slugs = await listSlugs();
    const posts = await Promise.all(slugs.map((s) => getPost(locale, s)));
    return posts
      .filter((p): p is NonNullable<typeof p> => p !== null)
      .map((p) => p.meta)
      .filter((m) => showDrafts || !m.draft)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  },
);

/** Ortak etiket sayısına, eşitlikte yeniliğe göre ilgili yazılar. */
export function relatedPosts(
  all: PostMeta[],
  current: PostMeta,
  limit = 2,
): PostMeta[] {
  return all
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score || b.p.publishedAt.localeCompare(a.p.publishedAt),
    )
    .slice(0, limit)
    .map(({ p }) => p);
}
