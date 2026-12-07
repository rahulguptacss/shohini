import { notFound } from "next/navigation";
import SiteShell from "../../../components/SiteShell";
import Breadcrumb from "../../../components/ui/Breadcrumb";
import BlogDetail from "../../../components/sections/BlogDetail";
import {
  allArticles,
  common,
  pages,
  sections,
} from "../../../components/types";

export function generateStaticParams() {
  return allArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = allArticles.find((a) => a.slug === slug);
  if (!article) {
    return {
      title: pages.blog.metadata.title,
      description: pages.blog.metadata.description,
    };
  }
  return {
    title: `${article.title} | ${pages.home.metadata.title}`,
    description: article.excerpt || article.lead_quote,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = allArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = allArticles.filter((a) => a.slug !== slug).slice(0, 3);
  const popular = allArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <SiteShell>
      <Breadcrumb
        items={[
          { label: pages.blog.title, href: "/blog" },
          { label: article.title },
        ]}
      />
      <BlogDetail
        article={article}
        related={related}
        popular={popular}
        categories={sections.categories.items}
        author={sections.meet_shohini}
        disclaimerTitle={common.Footer.disclaimer_title}
        disclaimerText={common.Footer.disclaimer}
        labels={sections.latest_blog.detail_labels}
      />
    </SiteShell>
  );
}
