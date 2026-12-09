import type { Metadata } from "next";
import { ProjectsListing } from "@/components/projects-listing";

export const metadata: Metadata = {
  title: "Dự án",
  description:
    "Không gian mang dấu ấn riêng. Mỗi dự án là một câu trả lời khác nhau cho bối cảnh, con người và cách sống.",
};

export default function ProjectsPage() {
  return <ProjectsListing page={1} />;
}
