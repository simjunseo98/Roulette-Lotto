import { PrismaClient } from '@prisma/client';

declare global {
  // globalThis 에 prisma instance 저장해서 hot reload 시 중복 방지
  var prisma: PrismaClient | undefined;
}

export const prisma =
  global.prisma ||
  new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
  });

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
