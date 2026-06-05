import HeroSection from "@/components/home/HeroSection";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedJobs from "@/components/home/FeaturedJobs";
import { SavedJobsProvider } from "@/context/SavedJobsContext";
import { getFeaturedJobsFromServer } from "@/lib/jobs-server";

export default async function HomePage() {
  const initialJobs = await getFeaturedJobsFromServer(4);

  return (
    <SavedJobsProvider>
      <HeroSection />
      <CategoryGrid />
      <FeaturedJobs initialJobs={initialJobs} />
    </SavedJobsProvider>
  );
}
