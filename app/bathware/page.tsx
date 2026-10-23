import { redirect } from "next/navigation";

export default function BathwarePage() {
  redirect("/gemstones?category=emeralds");
}
