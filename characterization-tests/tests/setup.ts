import { afterAll } from "vitest";
import { prisma } from "../src/prisma";

afterAll(async () => {
  await prisma.$disconnect();
});
