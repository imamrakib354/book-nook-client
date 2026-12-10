import type { Metadata } from "next";
import { Suspense } from "react";

import AddBookForm from "@/components/add-book/add-book-form";
import { PageSkeleton } from "@/components/feedback/loading-skeletons";
import { getCurrentUser } from "@/lib/helpers/get-current-user";

export const metadata: Metadata = {
  title: "BookNook | Add Book",
  description: "Add a book to BookNook and share your collection with other readers.",
};

async function AuthenticatedAddBook() {
  const user = await getCurrentUser();
  if (!user) return null;
  return <AddBookForm name={user.name} email={user.email} />;
}

export default function AddBookPage() {
  return <Suspense fallback={<PageSkeleton variant="form" />}><AuthenticatedAddBook /></Suspense>;
}
