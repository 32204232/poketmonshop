"use client"

import { useFormState } from "react-dom"
import { createProductAction } from "@/app/admin/products/actions"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { toast } from "sonner" // 알림 라이브러리 (필요 시 설치)

const initialState = {
  success: false,
  errors: {},
  message: ""
}

export default function ProductForm() {
  // useFormState를 통해 서버 액션의 결과값을 관리합니다.
  const [state, formAction] = useFormState(createProductAction, initialState)

  return (
    <form action={formAction} className="space-y-6 bg-white p-6 rounded-xl shadow-sm border">
      <div className="space-y-2">
        <Label htmlFor="name">상품명</Label>
        <input
          id="name"
          name="name"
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
            className="w-full p-2 border rounded-md"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">카테고리</Label>
        <select name="category" className="w-full p-2 border rounded-md">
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
          className="w-full p-2 border rounded-md"
        />
      </div>

      <Button type="submit" className="w-full font-bold">
        상품 등록하기
      </Button>

      {state?.message && !state.success && (
        <p className="text-sm text-center text-destructive font-medium">{state.message}</p>
      )}
    </form>
  )
}