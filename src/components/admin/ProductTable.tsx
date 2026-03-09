import { Product } from "@prisma/client";

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left font-semibold">상품명</th>
            <th className="px-4 py-3 text-left font-semibold">카테고리</th>
            <th className="px-4 py-3 text-right font-semibold">가격</th>
            <th className="px-4 py-3 text-right font-semibold">재고</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-medium">{product.name}</td>
              <td className="px-4 py-3 text-gray-600">{product.category}</td>
              <td className="px-4 py-3 text-right text-blue-600 font-mono">
                ${Number(product.price).toLocaleString()}
              </td>
              <td className="px-4 py-3 text-right font-semibold">
                {product.stock.toLocaleString()}개
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={4} className="px-4 py-10 text-center text-gray-400">
                등록된 상품이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}