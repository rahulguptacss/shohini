import type { ReactNode } from "react";
import SiteShell from "../components/SiteShell";
import Hero from "../components/sections/Hero";
import Categories from "../components/sections/Categories";
import FeaturedArticle from "../components/sections/FeaturedArticle";
import LatestBlog from "../components/sections/LatestBlog";
import MeetShohini from "../components/sections/MeetShohini";
import { pages, sections } from "../components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  Categories: <Categories data={sections.categories} />,
  FeaturedArticle: <FeaturedArticle data={sections.featured_article} />,
  LatestBlog: <LatestBlog data={sections.latest_blog} />,
  MeetShohini: <MeetShohini data={sections.meet_shohini} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <SiteShell>
      {pages.home.components.map((block) => (
        <div key={block.key}>{sectionMap[block.component]}</div>
      ))}
    </SiteShell>
  );
}
