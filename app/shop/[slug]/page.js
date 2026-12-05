import { ProductDetail } from '@/components/product-detail';
export default async function Page({ params }) {
  const { slug } = await params;
  return <ProductDetail key={slug} slug={slug} />;
}
