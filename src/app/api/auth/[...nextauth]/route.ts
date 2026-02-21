import NextAuth from "next-auth"
import Discord from "next-auth/providers/discord"
import { PrismaAdapter } from "@auth/prisma-adapter"
import prisma from "@/lib/prisma"

if (!process.env.DISCORD_CLIENT_ID) {
  throw new Error("Missing DISCORD_CLIENT_ID in .env")
}

if (!process.env.DISCORD_CLIENT_SECRET) {
  throw new Error("Missing DISCORD_CLIENT_SECRET in .env")
}

if (!process.env.AUTH_SECRET) {
  throw new Error("Missing AUTH_SECRET in .env")
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
    }),
  ],
  secret: process.env.AUTH_SECRET,
  callbacks: {
    session({ session, user }) {
      if (session.user) {
        session.user.id = user.id
      }
      return session
    },
  },
})

export const GET = handlers.GET
export const POST = handlers.POST
