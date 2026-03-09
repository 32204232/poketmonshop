// src/lib/prisma.ts
import { PrismaClient } from "@prisma/client";

// 개발 환경에서 Next.js의 Hot Reloading 때문에 
// DB 연결이 무한정 늘어나는 것을 방지하는 '싱글톤' 코드입니다.
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // 터미널에 실제 SQL 쿼리가 찍히게 해서 디버깅을 돕습니다.
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;