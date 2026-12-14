import type { Metadata } from "next";
import { InsightsListing } from "@/components/insights-listing";

export const metadata: Metadata = {
  title: "Kinh nghiệm xây nhà và thiết kế nội thất Đà Nẵng",
  description:
    "Bài viết của Đảo Ngọc Plus về thiết kế nội thất nhà phố, chi phí xây nhà trọn gói và cách chọn công ty xây dựng tại Đà Nẵng.",
  alternates: { canonical: "/goc-dao-ngoc/" },
};

export default function InsightsPage() {
  return <InsightsListing page={1} />;
}
