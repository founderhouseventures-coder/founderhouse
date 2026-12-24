/** Returns why a guide cannot be published, or "" when it is fine. Generated text goes live without an editor, so be strict. */
export function problem(post, guides) {
  const text = (v, min, max) => typeof v === "string" && v.trim().length >= min && v.length <= max;
  if (!post || !text(post.slug, 3, 80) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) return "bad slug";
  if (!text(post.title, 15, 90)) return "bad title";
  if (!text(post.description, 50, 180)) return "bad description";
  if (!Array.isArray(post.body) || post.body.length < 6 || post.body.length > 24 || !post.body.every((b) => text(b, 3, 1500))) return "bad body";
  if (post.body.some((b, i) => b.startsWith("## ") && (post.body[i + 1] ?? "## ").startsWith("## "))) return "empty heading";
  const all = [post.title, post.description, ...post.body].join(" ");
  if (all.split(/\s+/).length < 300) return "too short";
  if (/https?:|www\.|<[a-z!/]|@[a-z]|\d{6,}/i.test(all)) return "contains a link, markup, handle or long number";
  if (guides.some((g) => g.slug === post.slug || g.title.toLowerCase() === post.title.toLowerCase())) return "duplicate";
  return "";
}
