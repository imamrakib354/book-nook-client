import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "BookNook | Sign In",
  description: "Sign in to BookNook to borrow books, share your collection, and manage your account.",
};

export default function SignInLayout({ children }: { children: ReactNode }) {
  return children;
}
