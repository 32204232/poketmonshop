"use server"

import { revalidatePath } from "next/cache";
import { ProductSchema } from "@/lib/schema/product";
import { productRepository } from "@/lib/db/products";
import { redirect } from "next/navigation";

/**
 * 상품 수정을 위한 서버 액션
 * @param id 수정할 상품의 ID
 * @param prevState useFormState에서 전달되는 이전 상태
 * @param formData 폼 데이터
 */



export async function updateProductAction(id: string, prevState: any, formData: FormData) {
  // 1. FormData를 객체로 변환
  const rawData = Object.fromEntries(formData.entries());
  
  // 2. Zod 스키마를 이용한 유효성 검사
  const validatedFields = ProductSchema.safeParse(rawData);

  // 3. 검증 실패 시 에러 메시지 반환
  if (!validatedFields.success) {
    return {
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
      message: "입력값을 확인해주세요."
    };
  }

  try {
    // 4. DAL(Repository)을 호출하여 DB 업데이트
    // productRepository.update(id, data) 형식으로 호출합니다.
    await productRepository.update(id, validatedFields.data);

    // 5. 상품 목록 페이지의 캐시를 갱신하여 최신 데이터를 보여줍니다.
    revalidatePath("/admin/products");
    
  } catch (error) {
    console.error("Database Update Error:", error);
    return {
      success: false,
      message: "데이터베이스 수정 중 오류가 발생했습니다."
    };
  }

  // 6. 성공 시 상품 목록 페이지로 이동합니다.
  redirect("/admin/products");
}
  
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