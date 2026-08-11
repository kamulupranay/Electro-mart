import type { Metadata } from "next";
import { LoginClient } from "./LoginClient";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Electro Mart or continue as a guest electronics shopper.",
};

type LoginPageProps = {
  searchParams: Promise<{ redirectTo?: string }>;
};

function getSafeRedirect(path?: string) {
  if (!path?.startsWith("/") || path.startsWith("//")) {
    return "/products";
  }

  return path;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { redirectTo } = await searchParams;
  return <LoginClient redirectTo={getSafeRedirect(redirectTo)} />;
}
