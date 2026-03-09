import { prisma } from "@/lib/prisma";
import { ProductInput } from "../schema/product";

export const productRepository = {
  /**
   * 새로운 상품을 데이터베이스에 생성합니다.
   */
  async create(data: ProductInput & { slug: string }) {
    return await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price, // Prisma가 Decimal로 자동 변환 처리함
        stock: data.stock,
        category: data.category,
        images: data.images ?? "", // undefined일 경우 빈 문자열 처리
      },
    });
  },

  /**
   * 최신순으로 모든 상품 목록을 가져옵니다.
   */
  async findAll() {
    return await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
  },

  /**
   * 특정 ID를 가진 상품을 조회합니다.
   */
  async findById(id: string) {
    return await prisma.product.findUnique({
      where: { id },
    });
  },

  /**
   * 상품 정보를 업데이트합니다.
   */
  async update(id: string, data: Partial<ProductInput>) {
    return await prisma.product.update({
      where: { id },
      data,
    });
  },

  /**
   * 상품을 삭제합니다.
   */
  async delete(id: string) {
    return await prisma.product.delete({
      where: { id },
    });
  }
};