import Home from "@/components/Home";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ReUse — Troque, compre ou venda com segurança",
  description: "Plataforma colaborativa de trocas e economia circular.",
};

export default function HomePage() {
  return <Home />;
}
