import { supabase } from "@/integrations/supabase/client";
import { SEED_POSTS } from "./blog-seed";

const FALLBACK_COVERS = [
  "/uploads/blog/post-1.jpg",
  "/uploads/blog/post-2.jpg",
  "/uploads/blog/post-3.jpg",
  "/uploads/blog/post-4.jpg",
  "/uploads/blog/post-6.jpg",
  "/uploads/blog/post-7.jpg",
  "/uploads/blog/post-8.jpg",
  "/uploads/blog/post-9.jpg",
  "/uploads/blog/post-10.jpg",
  "/uploads/blog/post-11.jpg",
  "/uploads/blog/post-12.jpg",
  "/uploads/blog/post-13.jpg",
  "/uploads/blog/post-14.jpg",
  "/uploads/blog/post-15.jpg",
];

function sanitizeCoverUrl(url: string | null | undefined, index: number): string {
  if (!url || !url.startsWith("/uploads/blog/")) {
    return FALLBACK_COVERS[index % FALLBACK_COVERS.length];
  }
  return url;
}

export async function listPublishedPosts() {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("id, slug, title, description, category, cover_url, author_name, published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    const dbPosts = !error && data
      ? data.map((p, idx) => ({
          ...p,
          cover_url: sanitizeCoverUrl(p.cover_url, idx),
        }))
      : [];

    const existingSlugs = new Set(dbPosts.map((p) => p.slug));
    const merged = [
      ...dbPosts,
      ...SEED_POSTS.filter((p) => !existingSlugs.has(p.slug)),
    ].slice(0, FALLBACK_COVERS.length);

    return { posts: merged, error: null as string | null };
  } catch {
    return { posts: SEED_POSTS, error: null as string | null };
  }
}

export async function getPublishedPost(input: { slug: string } | { data: { slug: string } }) {
  const slug = "data" in input ? input.data.slug : input.slug;
  try {
    const { data: post, error } = await supabase
      .from("posts")
      .select("id, slug, title, description, category, cover_url, content_html, author_name, published_at")
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && post) {
      return {
        post: {
          ...post,
          cover_url: sanitizeCoverUrl(post.cover_url, 0),
        },
        error: null as string | null,
      };
    }
  } catch {
    // fallback to seed
  }

  const seedPost = SEED_POSTS.find((p) => p.slug === slug) ?? null;
  return { post: seedPost, error: null as string | null };
}

export function estimateReadingMinutes(html: string) {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  return Math.max(1, Math.round(words / 220));
}

export function formatDatePtBr(iso: string | null | undefined) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
  } catch {
    return iso;
  }
}
