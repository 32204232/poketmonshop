import { Product } from "@prisma/client";
import Link from "next/link"; // 페이지 이동을 위한 Link 컴포넌트 추가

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
            <th className="px-4 py-3 text-right font-semibold">관리</th> {/* 관리 헤더 추가 */}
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
              <td className="px-4 py-3 text-right">
                {/* 수정 페이지로 이동하는 링크 추가 */}
                <Link 
                  href={`/admin/products/${product.id}/edit`} 
                  className="text-blue-500 hover:text-blue-700 hover:underline text-xs font-medium"
                >
                  수정
                </Link>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              {/* 컬름이 5개로 늘어났으므로 colSpan을 5로 수정 */}
              <td colSpan={5} className="px-4 py-10 text-center text-gray-400">
                등록된 상품이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}