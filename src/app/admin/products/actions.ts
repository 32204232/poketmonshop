"use server"

import { revalidatePath } from "next/cache";
import { ProductSchema } from "@/lib/schema/product";
import { productRepository } from "@/lib/db/products";

export async function createProductAction(prevState: any, formData: FormData) {
  // 1. FormData를 객체로 변환
  const rawData = Object.fromEntries(formData.entries());
  
  // 2. Zod 스키마를 통한 엄격한 검증
  const validatedFields = ProductSchema.safeParse(rawData);

  // 3. 검증 실패 시: 필드별 에러 메시지 반환
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "입력값을 확인해주세요."
    };
  }

  // 4. 비즈니스 로직: 중복 방지를 위한 슬러그 생성
  const slug = validatedFields.data.name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // 특수문자 제거
    .replace(/[\s_-]+/g, '-') // 공백을 하이픈으로
    .replace(/^-+|-+$/g, '') + "-" + Date.now();

  try {
    // 5. DAL(Repository) 호출
    await productRepository.create({
      ...validatedFields.data,
      slug,
    });

    // 6. 캐시 갱신 및 성공 반환
    revalidatePath("/admin/products");
    return { success: true, message: "상품이 성공적으로 등록되었습니다." };
  } catch (error) {
    console.error("Database Error:", error);
    return {
      success: false,
      message: "데이터베이스 저장 중 오류가 발생했습니다."
    };
  }
}