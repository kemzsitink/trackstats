// src/lib/prisma.ts
import "dotenv/config"; // load env trước tiên
import { PrismaClient } from "../generated/prisma/client"; // dùng path chuẩn

// Singleton để tránh tạo nhiều client trong dev (Turbopack / HMR)
let prisma: PrismaClient;

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  // @ts-ignore
  if (!global.prisma) {
    // @ts-ignore
    global.prisma = new PrismaClient();
  }
  // @ts-ignore
  prisma = global.prisma;
}

export default prisma;