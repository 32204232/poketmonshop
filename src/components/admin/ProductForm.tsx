"use client"

import { useFormState } from "react-dom"
import { createProductAction, updateProductAction } from "@/app/admin/products/actions"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Product } from "@prisma/client" // Prisma 모델 타입 추가

// 컴포넌트 Props 정의: 수정 시에는 product 데이터를 받습니다.
interface ProductFormProps {
  product?: Product | null;
}

const initialState = {
  success: false,
  errors: {},
  message: ""
}

export default function ProductForm({ product }: ProductFormProps) {
  // 1. 수정 모드일 경우 action에 ID를 미리 바인딩(bind)합니다.
  // bind를 사용하면 클라이언트에서 서버 액션으로 'id' 인자를 안전하게 넘길 수 있습니다.
  const updateProductWithId = updateProductAction.bind(null, product?.id || "");
  
  // 2. product 존재 여부에 따라 실행할 액션을 결정합니다.
  const formActionWithMode = product ? updateProductWithId : createProductAction;

  const [state, formAction] = useFormState(formActionWithMode, initialState)

  return (
    <form action={formAction} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-bold text-gray-800">
        {product ? "상품 정보 수정" : "새 상품 등록"}
      </h2>

      <div className="space-y-2">
        <Label htmlFor="name">상품명</Label>
        <input
          id="name"
          name="name"
          defaultValue={product?.name} // 기존 값 채우기
          className={`w-full p-2 border rounded-md ${state?.errors?.name ? "border-destructive" : ""}`}
          placeholder="예: 이브이 히어로즈 부스터 박스"
        />
        {state?.errors?.name && (
          <p className="text-xs text-destructive">{state.errors.name[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="price">가격 ($)</Label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            defaultValue={product ? Number(product.price) : ""} // Decimal 타입을 숫자로 변환
            className="w-full p-2 border rounded-md"
          />
          {state?.errors?.price && (
            <p className="text-xs text-destructive">{state.errors.price[0]}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="stock">재고</Label>
          <input
            id="stock"
            name="stock"
            type="number"
            defaultValue={product?.stock}
            className="w-full p-2 border rounded-md"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">카테고리</Label>
        <select 
          name="category" 
          defaultValue={product?.category || "Booster Box"} 
          className="w-full p-2 border rounded-md"
        >
          <option value="Booster Box">부스터 박스</option>
          <option value="Elite Trainer Box">엘리트 트레이너 박스</option>
          <option value="Single Pack">개별 팩</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">상세 설명</Label>
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description || ""}
          className="w-full p-2 border rounded-md"
        />
      </div>

      <Button type="submit" className="w-full font-bold">
        {product ? "수정 완료하기" : "상품 등록하기"}
      </Button>

      {state?.message && !state.success && (
        <p className="text-sm text-center text-destructive font-medium">{state.message}</p>
      )}
    </form>
  )
}