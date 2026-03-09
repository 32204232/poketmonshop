import { z } from "zod";

export const ProductSchema = z.object({
  name: z.string().min(2, "상품명은 최소 2자 이상이어야 합니다."),
  description: z.string().min(10, "설명은 최소 10자 이상이어야 합니다."),
  price: z.coerce.number().positive("가격은 0보다 커야 합니다."),
  stock: z.coerce.number().int().nonnegative("재고는 0 이상이어야 합니다."),
  category: z.string(),
  images: z.string().url("유효한 이미지 URL이 필요합니다.").optional().or(z.string().length(0)),
});

export type ProductInput = z.infer<typeof ProductSchema>;