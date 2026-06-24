import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { blogPosts } from "../postsData";
import Button from "@/components/ui/Button";
import BlogAnimationWrapper from "@/components/blog/BlogAnimationWrapper";

// Next.js 15 Route Params Interface
interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate Dynamic SEO Metadata for Next.js 15 App Router
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: "Article Not Found | ApexDigital Blog",
      description: "The requested blog article could not be found."
    };
  }

  return {
    title: `${post.title} | ApexDigital Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Alex Mercer"]
    }
  };
}

// Generate static params for pre-rendering during production build
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  // Await params promise in accordance with Next.js 15
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Simple text renderer to convert basic Markdown syntax into beautiful elements
  const renderContent = (content: string) => {
    return content.split("\n\n").map((block, index) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith("###")) {
        return (
          <h3 key={index} className="font-display font-extrabold text-2xl sm:text-3xl mt-8 mb-4 text-foreground leading-tight">
            {trimmed.replace("###", "").trim()}
          </h3>
        );
      }

      if (trimmed.startsWith("1.") || trimmed.startsWith("2.") || trimmed.startsWith("3.")) {
        return (
          <ol key={index} className="list-decimal pl-6 space-y-2.5 text-muted-foreground my-4 text-base sm:text-lg">
            {trimmed.split("\n").map((li, i) => (
              <li key={i} className="leading-relaxed">
                {li.replace(/^\d+\.\s*/, "").split("**").map((txt, idx) => {
                  if (idx % 2 === 1) return <strong key={idx} className="text-foreground font-bold">{txt}</strong>;
                  return txt;
                })}
              </li>
            ))}
          </ol>
        );
      }

      if (trimmed.startsWith("*") || trimmed.startsWith("-")) {
        return (
          <ul key={index} className="list-disc pl-6 space-y-2.5 text-muted-foreground my-4 text-base sm:text-lg">
            {trimmed.split("\n").map((li, i) => (
              <li key={i} className="leading-relaxed">
                {li.replace(/^[*-\s]+/, "").split("**").map((txt, idx) => {
                  if (idx % 2 === 1) return <strong key={idx} className="text-foreground font-bold">{txt}</strong>;
                  return txt;
                })}
              </li>
            ))}
          </ul>
        );
      }

      // Default paragraph with bold syntax parser
      return (
        <p key={index} className="text-muted-foreground leading-relaxed mb-4 text-base sm:text-lg">
          {trimmed.split("**").map((text, i) => {
            if (i % 2 === 1) {
              return <strong key={i} className="text-foreground font-bold">{text}</strong>;
            }
            return text;
          })}
        </p>
      );
    });
  };

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 bg-grid-pattern">
      {/* Back button */}
      <div className="mb-8">
        <Link href="/blog">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft size={16} /> Back to Blog
          </Button>
        </Link>
      </div>

      {/* Main Content wrapped in Client-Side Animation */}
      <BlogAnimationWrapper>
        <article className="space-y-6">
          <div className="space-y-4 border-b border-border/60 pb-8">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="px-2.5 py-1 rounded bg-primary/10 text-primary font-bold uppercase tracking-wide">
                {post.category}
              </span>
              <span className="flex items-center gap-1 font-medium">
                <Calendar size={12} /> {post.date}
              </span>
              <span className="flex items-center gap-1 font-medium">
                <Clock size={12} /> {post.readTime}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight text-foreground">
              {post.title}
            </h1>
            
            <p className="text-lg text-muted-foreground italic leading-relaxed pt-2">
              {post.excerpt}
            </p>
          </div>

          {/* Article Body */}
          <div className="prose prose-slate dark:prose-invert max-w-none pt-4">
            {renderContent(post.content)}
          </div>
        </article>
      </BlogAnimationWrapper>

      {/* Dynamic CTA at bottom of post */}
      <section className="mt-16 py-12 px-6 sm:px-10 rounded-2xl bg-muted/20 border border-border/40 text-center space-y-6">
        <h3 className="font-display font-bold text-xl text-foreground">
          Ready to apply this strategy to your business?
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Get a personalized action plan matching your local competitor strengths. We help you choose the best tools for your needs — Next.js, Shopify, WordPress, Figma, FlutterFlow, etc.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/audit">
            <Button className="gap-2 text-xs">
              Request Free Presence Audit
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="text-xs">
              Schedule Call
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
