import React from "react";
import Link from "next/link";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Rescue One Knowledge Center</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            HVAC & Plumbing Blog
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Explore tips, expert maintenance recommendations, and guides on how to reduce your utility bills and keep your plumbing leak-free in Arizona.
          </p>
        </div>
      </div>

      {/* Main Blog Cards Grid */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <div
              key={post.slug}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:bg-white hover:border-slate-350 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Post Header Image */}
              <div className="relative h-48 md:h-56 bg-slate-200 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                  {post.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 space-y-4 text-left flex-grow flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-slate-400 text-xs font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-black font-heading text-slate-900 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-slate-505 text-xs md:text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/50 mt-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-secondary hover:text-accent-dark hover:gap-2.5 transition-all cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
