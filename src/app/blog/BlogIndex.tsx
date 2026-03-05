"use client";

import { useState } from "react";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { blogCategories } from "@/lib/constants";
import {
  getAllPosts,
  getFeaturedPost,
  getPostsByCategory,
  formatDate,
} from "@/lib/blog";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState("all");
  const featuredPost = getFeaturedPost();
  const posts =
    activeCategory === "all"
      ? getAllPosts()
      : getPostsByCategory(activeCategory);
  const nonFeaturedPosts =
    activeCategory === "all"
      ? posts.filter((p) => !p.featured)
      : posts;

  return (
    <>
      {/* Hero */}
      <section className="bg-teal-50 pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <MotionWrapper>
            <Badge>Resources</Badge>
            <h1 className="mt-4 font-heading text-4xl font-bold text-gray-900 md:text-5xl">
              Insights
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-600 font-body">
              Expert perspectives on AI in healthcare operations, revenue cycle
              automation, and care access strategy.
            </p>
          </MotionWrapper>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter by category">
          {blogCategories.map((cat) => (
            <button
              key={cat.slug}
              role="tab"
              aria-selected={activeCategory === cat.slug}
              onClick={() => setActiveCategory(cat.slug)}
              className={`rounded-full px-5 py-2.5 text-sm font-body font-medium transition-all duration-150 min-h-[44px] cursor-pointer ${
                activeCategory === cat.slug
                  ? "bg-teal-700 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-teal-100 hover:text-teal-700"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {activeCategory === "all" && featuredPost && (
          <MotionWrapper className="mb-12">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer md:p-10"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
                <div className="flex-1">
                  <Badge>{featuredPost.category}</Badge>
                  <h2 className="mt-3 font-heading text-2xl font-bold text-gray-900 group-hover:text-teal-700 transition-colors md:text-3xl">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-3 text-[15px] text-gray-600 font-body leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-gray-600 font-body">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {formatDate(featuredPost.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readingTime}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-teal-700 font-heading font-medium text-sm group-hover:translate-x-1 transition-transform">
                  Read article <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </Link>
          </MotionWrapper>
        )}

        {/* Post Grid */}
        {nonFeaturedPosts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {nonFeaturedPosts.map((post, i) => (
              <MotionWrapper key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer h-full"
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-body font-medium uppercase tracking-wider ${
                      post.categorySlug === "revenue-cycle"
                        ? "bg-magenta-100 text-magenta-600"
                        : post.categorySlug === "care-access"
                        ? "bg-teal-100 text-teal-700"
                        : "bg-teal-100 text-teal-700"
                    }`}
                  >
                    {post.category}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-gray-600 font-body leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-gray-600 font-body">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime}
                    </span>
                  </div>
                </Link>
              </MotionWrapper>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg text-gray-600 font-body">
              No articles in this category yet. Check back soon or explore all
              posts.
            </p>
            <button
              onClick={() => setActiveCategory("all")}
              className="mt-4 text-teal-700 font-heading font-medium hover:text-teal-500 transition-colors cursor-pointer"
            >
              View all posts
            </button>
          </div>
        )}
      </div>
    </>
  );
}
