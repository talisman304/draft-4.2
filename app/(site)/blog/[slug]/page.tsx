import { notFound } from "next/navigation";
import Section from "@/components/Section";
import { getAllPosts, getPostSource } from "@/lib/mdx";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const all = getAllPosts();
  const exists = all.find((p) => p.slug === params.slug);
  if (!exists) return notFound();

  const { data, content } = getPostSource(params.slug);

  const { content: mdxContent } = await compileMDX({
    source: content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm]
      }
    }
  });

  return (
    <Section eyebrow="Blog" title={String(data.title)} subtitle={String(data.excerpt || "")}>
      <article className="glass rounded-xl p-6 prose prose-invert max-w-none">
        {mdxContent}
      </article>
    </Section>
  );
}
