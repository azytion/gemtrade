import { redirect } from "next/navigation";

export default function LightingPage() {
  redirect("/gemstones?category=sapphires");
}
