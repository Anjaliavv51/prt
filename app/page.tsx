import { getPortfolioContent } from "@/lib/portfolio-data";
import HomeClient from "@/components/HomeClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const content = await getPortfolioContent();

  return <HomeClient initialContent={content} />;
}