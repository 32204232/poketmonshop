import { productRepository } from "@/lib/db/products"; //
import ProductForm from "@/components/admin/ProductForm"; //
import { notFound } from "next/navigation";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  // URL에서 전달된 ID로 상품 정보를 가져옵니다.
  const product = await productRepository.findById(params.id); //

  // 상품이 없으면 404 페이지를 보여줍니다.
  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      {/* 리팩토링한 공용 폼에 기존 상품 데이터를 넘겨줍니다. */}
      <ProductForm product={product} />
    </div>
  );
}