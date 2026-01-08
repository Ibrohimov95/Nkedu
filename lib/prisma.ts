import { PrismaClient } from '@prisma/client'
import { PrismaLibSQL } from '@prisma/adapter-libsql'
import { createClient } from '@libsql/client'

const prismaClientSingleton = () => {
    const connectionString = process.env.DATABASE_URL
    const authToken = process.env.TURSO_AUTH_TOKEN

    // If we are on the server (node) or edge but have variables
    if (connectionString && connectionString.includes('turso.io')) {
        const turso = createClient({
            url: connectionString,
            authToken: authToken,
        })
        const adapter = new PrismaLibSQL(turso)
        return new PrismaClient({ adapter })
    }

    // Fallback for local development if not using Turso yet or just standard sqlite
    return new PrismaClient()
}

declare global {
    var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma
