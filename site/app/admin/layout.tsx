import type { Metadata } from "next";

// Painel do Deyvid: nunca indexado, nunca em cache.
export const metadata: Metadata = {
  title: "Painel | Royal Imports",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-full bg-paper text-ink">{children}</div>;
}
