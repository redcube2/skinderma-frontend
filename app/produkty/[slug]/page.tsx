import { wooProductUrl } from "@/lib/woocommerce";
import { redirect } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(wooProductUrl(slug));
}
