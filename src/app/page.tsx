import type { Metadata } from "next";
import Banner from "@/components/home/banner";
import HowBorrowingWorks from "@/components/home/how-borrowing-works";
import TopCategories from "@/components/home/top-categories";
import NewArrivals from "@/components/home/new-arrivals";

export const metadata: Metadata = {
  title: "BookNook | Home",
  description: "Discover new books, explore popular categories, and borrow or share your next great read with BookNook.",
};

const Home = () => {
  return (
    <main className="flex-1">
      <Banner />
      <NewArrivals />
      <HowBorrowingWorks />
      <TopCategories />
    </main>
  );
};

export default Home;
