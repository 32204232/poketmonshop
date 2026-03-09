import { productRepository } from "@/lib/db/products"
import ProductForm from "@/components/admin/ProductForm"
import ProductTable from "@/components/admin/ProductTable" // 이전 단계에서 만든 테이블

export default async function AdminProductsPage() {
  // 서버 사이드에서 즉시 데이터를 조회합니다.
  const products = await productRepository.findAll()

  return (
    <div className="max-w-5xl mx-auto p-10">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">Inventory Management</h1>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* 왼쪽: 등록 폼 (Client Component) */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Add New Item</h2>
          <ProductForm />
        </div>

        {/* 오른쪽: 재고 목록 (Server Component 데이터 전달) */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4">Current Stock ({products.length})</h2>
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  )
}