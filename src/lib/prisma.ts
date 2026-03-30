import { PrismaClient } from '@prisma/client'

// Robust Prisma instantiation for Next.js 16
const prismaClientSingleton = () => {
  return new PrismaClient()
}

declare global {
  var prismaInstance: undefined | PrismaClient
}

const prisma = globalThis.prismaInstance ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaInstance = prisma
