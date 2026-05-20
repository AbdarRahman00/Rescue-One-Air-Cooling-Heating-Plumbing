import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ChevronLeft, Phone, ShieldCheck } from "lucide-react";
import { blogPosts } from "@/data/blog";
import Button from "@/components/ui/Button";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-white py-16 text-left">
      <div className="container-custom space-y-8">
        
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-secondary transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Article Content Column */}
          <article className="lg:col-span-8 space-y-6 md:space-y-8">
            
            <div className="space-y-4">
              <span className="inline-flex items-center bg-primary text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                {post.category}
              </span>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black font-heading text-slate-900 leading-tight">
                {post.title}
              </h1>

              <div className="flex items-center gap-6 text-slate-400 text-xs font-semibold">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>

            {/* Main Featured Image */}
            <div className="relative h-64 md:h-96 bg-slate-100 rounded-2xl overflow-hidden shadow-inner border border-slate-200">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Article Typographic Copy */}
            <div className="prose prose-slate max-w-none text-slate-650 text-sm md:text-base leading-relaxed space-y-6">
              {post.content.split("\n\n").map((para, pidx) => (
                <p key={pidx} className="whitespace-pre-wrap">
                  {para}
                </p>
              ))}
            </div>

          </article>

          {/* Sidebar Conversion Column */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-primary text-white p-6 md:p-8 rounded-2xl border border-slate-800 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/15 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10 space-y-3 text-left">
                <span className="text-[10px] text-accent font-black uppercase tracking-widest block">Need immediate support?</span>
                <h3 className="text-xl font-bold font-heading">We are ready 24/7!</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Call our Tempe diagnostic dispatch office. We will send a stocked service vehicle immediately.
                </p>
              </div>

              <div className="relative z-10 space-y-4 pt-4 border-t border-slate-850">
                <a
                  href="tel:6025369593"
                  className="flex items-center justify-center gap-2 bg-cta-gradient text-white font-black py-3.5 px-4 rounded-lg shadow-md transition-all active:scale-97 text-sm w-full"
                >
                  <Phone className="w-4 h-4 animate-pulse" />
                  <span>Call (602) 536-9593</span>
                </a>
                
                <div className="flex items-center gap-2.5 text-[10px] font-bold text-slate-450 uppercase justify-center tracking-wider">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
                  <span>ROC Licensed #318260</span>
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
