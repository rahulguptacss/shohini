import { Suspense, type ReactNode } from "react";
import SiteShell from "../../components/SiteShell";
import Breadcrumb from "../../components/ui/Breadcrumb";
import BlogList from "../../components/sections/BlogList";
import { allArticles, pages, sections } from "../../components/types";

const sectionMap: Record<string, ReactNode> = {
  BlogList: (
    <Suspense fallback={<div className="py-20 bg-[#F7F4ED]" />}>
      <BlogList
        blogData={sections.latest_blog}
        categories={sections.categories.items}
        articles={allArticles}
      />
    </Suspense>
  ),
};

export const metadata = {
  title: pages.blog.metadata.title,
  description: pages.blog.metadata.description,
};

export default function BlogPage() {
  return (
    <SiteShell>
      <Breadcrumb items={[{ label: pages.blog.title }]} />
      {pages.blog.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
