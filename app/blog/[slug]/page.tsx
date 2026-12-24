import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPage } from "@/components/group/BlogPostPage";
import { FloatingContact } from "@/components/FloatingContact";
import { GroupFooter } from "@/components/group/GroupFooter";
import { GroupHeader } from "@/components/group/GroupHeader";
import { ScrollToTop } from "@/components/ScrollToTop";
import { blogPosts, getBlogPost } from "@/lib/blog-content";
import { groupSite } from "@/lib/group-content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return { title: `Blog | ${groupSite.groupName}` };
  }
  return {
    title: `${post.title} | ${groupSite.groupName}`,
    description: post.excerpt,
  };
}

export default async function BlogPostRoute({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <GroupHeader />
      <main>
        <BlogPostPage post={post} />
      </main>
      <GroupFooter />
      <FloatingContact contacts="group" />
      <ScrollToTop />
    </>
  );
}