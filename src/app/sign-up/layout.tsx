import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "BookNook | Sign Up",
  description: "Create a BookNook account to discover, borrow, and share books with a community of readers.",
};

export default function SignUpLayout({ children }: { children: ReactNode }) {
  return children;
}
