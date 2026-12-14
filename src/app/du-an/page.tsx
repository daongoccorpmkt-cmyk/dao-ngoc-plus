import type { Metadata } from "next";
import { ProjectsListing } from "@/components/projects-listing";

export const metadata: Metadata = {
  title: "Dự án thiết kế nội thất và xây dựng tại Đà Nẵng",
  description:
    "Các dự án nhà phố, căn hộ và biệt thự Đảo Ngọc Plus đã thực hiện tại Đà Nẵng, từ thiết kế nội thất đến hoàn thiện công trình.",
  alternates: { canonical: "/du-an/" },
};

export default function ProjectsPage() {
  return <ProjectsListing page={1} />;
}
