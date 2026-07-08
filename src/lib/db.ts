import path from "path";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import type { Config } from "@libsql/client";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

function resolveLocalDatabasePath(url: string): string {
  const filePath = url.replace(/^file:/, "");
  return path.isAbsolute(filePath)
    ? filePath
    : path.join(process.cwd(), filePath.replace(/^\.\//, ""));
}

export function getLibsqlConfig(): Config {
  const url =
    process.env.TURSO_DATABASE_URL ??
    process.env.DATABASE_URL ??
    "file:./dev.db";

  if (url.startsWith("libsql:") || url.startsWith("https:")) {
    const authToken = process.env.TURSO_AUTH_TOKEN;
    if (!authToken) {
      throw new Error("TURSO_AUTH_TOKEN is required when using a remote Turso database.");
    }

    return { url, authToken };
  }

  return { url: `file:${resolveLocalDatabasePath(url)}` };
}

export function createPrismaClient() {
  return new PrismaClient({
    adapter: new PrismaLibSql(getLibsqlConfig()),
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
