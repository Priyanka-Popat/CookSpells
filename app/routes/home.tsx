import type { Route } from "./+types/home";
import { Header } from "~/components/header";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "CookSpells" },
    { name: "description", content: "Cast your favorite Recipes" },
  ];
}

export default function Home() {
  return <Header />;
}
