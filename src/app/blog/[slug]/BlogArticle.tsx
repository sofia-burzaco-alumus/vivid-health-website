"use client";

import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import CTABanner from "@/components/sections/CTABanner";
import MotionWrapper from "@/components/motion/MotionWrapper";
import { formatDate, getRelatedPosts, type BlogPost } from "@/lib/blog";
import { Calendar, Clock, ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

function renderMarkdown(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let key = 0;

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={key++} className="my-4 space-y-2 pl-6 list-disc">
          {currentList.map((item, i) => (
            <li key={i} className="text-[15px] text-gray-600 font-body leading-relaxed">
              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>') }} />
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={key++} className="mt-10 mb-4 font-heading text-2xl font-bold text-gray-900">
          {trimmed.replace("## ", "")}
        </h2>
      );
    } else if (trimmed.startsWith("### ")) {
      flushList();
      elements.push(
        <h3 key={key++} className="mt-8 mb-3 font-heading text-xl font-semibold text-gray-900">
          {trimmed.replace("### ", "")}
        </h3>
      );
    } else if (trimmed.startsWith("- ")) {
      currentList.push(trimmed.replace("- ", ""));
    } else if (trimmed.match(/^\d+\. /)) {
      currentList.push(trimmed.replace(/^\d+\. /, ""));
    } else if (trimmed === "") {
      flushList();
    } else {
      flushList();
      elements.push(
        <p
          key={key++}
          className="my-4 text-[15px] text-gray-600 font-body leading-relaxed md:text-base md:leading-[1.8]"
          dangerouslySetInnerHTML={{
            __html: trimmed.replace(
              /\*\*(.*?)\*\*/g,
              '<strong class="text-gray-900 font-semibold">$1</strong>'
            ),
          }}
        />
      );
    }
  }

  flushList();
  return elements;
}

export default function BlogArticle({ post }: { post: BlogPost }) {
  const relatedPosts = getRelatedPosts(post.slug, 2);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-teal-50 pt-24 pb-0 md:pt-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-600 font-body">
            <Link href="/" className="hover:text-teal-700 transition-colors">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-teal-700 transition-colors">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gray-900 truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <section className="bg-teal-50 pt-6 pb-12 md:pb-16">
        <div className="mx-auto max-w-3xl px-6">
          <MotionWrapper>
            <Badge
              variant={
                post.categorySlug === "revenue-cycle"
                  ? "magenta"
                  : post.categorySlug === "care-access"
                  ? "teal"
                  : "default"
              }
            >
              {post.category}
            </Badge>
            <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900 md:text-4xl lg:text-[44px] lg:leading-tight">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-gray-600 font-body">
              <span>{post.author}</span>
              <span className="h-1 w-1 rounded-full bg-gray-400" />
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readingTime}
              </span>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-6">
          <MotionWrapper>
            <div className="prose-vivid">{renderMarkdown(post.content)}</div>
          </MotionWrapper>

          {/* Back to blog */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <Button href="/blog" variant="ghost">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to all articles
            </Button>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-teal-50 py-16" aria-label="Related articles">
          <div className="mx-auto max-w-[1200px] px-6">
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-8">
              Related articles
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group block rounded-2xl border border-gray-100 bg-white p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <span className="text-xs font-body font-medium uppercase tracking-wider text-teal-700">
                    {related.category}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">
                    {related.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 font-body line-clamp-2">
                    {related.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-sm text-teal-700 font-heading font-medium">
                    Read article <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABanner
        headline="See how Vivid Health automates healthcare calls."
        subheadline="Book a demo to learn how AI voice agents can transform your operations."
      />
    </>
  );
}
