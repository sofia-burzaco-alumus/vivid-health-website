import type { Metadata } from "next";
import BlogIndex from "./BlogIndex";

export const metadata: Metadata = {
  title: "Insights — AI in Healthcare Operations",
  description:
    "Expert perspectives on AI voice agents, healthcare revenue cycle automation, care access, enrollment strategies, and operational efficiency.",
};

export default function BlogPage() {
  return <BlogIndex />;
}
