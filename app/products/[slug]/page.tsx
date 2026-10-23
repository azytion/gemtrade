import { redirect } from "next/navigation";

interface Props {
  params: { slug: string } | Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const resolved = await Promise.resolve(params);
  redirect(`/gemstones/${resolved.slug}`);
}
