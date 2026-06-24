"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { blogPosts } from "./postsData";
import Card from "@/components/ui/Card";

export default function Blog() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 bg-grid-pattern">
      {/* Background Blurs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <BookOpen size={12} /> Local Business Resources
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-tight">
          ApexDigital <span className="text-gradient">Resource Blog</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          No jargon. No fluff. Just straightforward, actionable guides on website conversion, local SEO maps pack, and search ads strategy for small business owners.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {blogPosts.map((post, index) => (
          <Card key={post.slug} delay={index * 0.1} className="flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="px-2.5 py-1 rounded bg-primary/10 text-primary font-bold uppercase tracking-wide">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <Calendar size={12} /> {post.date}
                </span>
              </div>
              
              <h2 className="font-display font-extrabold text-xl leading-snug text-foreground hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-border/40 mt-6 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-muted-foreground font-semibold">
                <Clock size={12} /> {post.readTime}
              </span>
              <Link 
                href={`/blog/${post.slug}`}
                className="text-primary font-bold hover:underline flex items-center gap-1"
              >
                Read Article <ArrowRight size={12} />
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Blog Newsletter CTA */}
      <section className="py-20 max-w-4xl mx-auto text-center mt-12">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl space-y-6 bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-transparent">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
            Get Marketing Advice directly in your inbox
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            I send one case study or local marketing tip twice a month. Zero spam, unsubscribe at any time.
          </p>
          <div className="pt-2 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Enter your email address"
              className="flex-grow px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/80 focus:border-transparent transition-all duration-200"
            />
            <button 
              onClick={() => alert("Thank you! You have subscribed.")}
              className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:brightness-105 active:scale-98 transition-all cursor-pointer"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
