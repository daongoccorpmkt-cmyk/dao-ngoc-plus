import type { Metadata } from "next";
import { InsightsListing } from "@/components/insights-listing";

export const metadata: Metadata = {
  title: "Góc Đảo Ngọc",
  description:
    "Kiến thức & cảm hứng — góc nhìn thực tế về kiến trúc, xây dựng và giá trị bền vững.",
};

export default function InsightsPage() {
  return <InsightsListing page={1} />;
}
