import type { Metadata } from "next";
import Link from "next/link";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = {
  title: "Swasti Mishra | Page not found",
};

// Unmatched URLs render here inside the root layout only, so wrap the page in
// the site layout to keep the sidebar and theme.
export default function NotFound() {
  return (
    <SiteLayout>
      <h1 data-text="Page not found">Page not found</h1>
      <p>
        This page doesn&apos;t exist, or it moved. Try the <Link href="/">home page</Link>, or jump straight to{" "}
        <Link href="/projects">Projects</Link>, <Link href="/writing">Writing</Link>,{" "}
        <Link href="/illustration">Illustration</Link>, or <Link href="/about">About &amp; Contact</Link>.
      </p>
    </SiteLayout>
  );
}
