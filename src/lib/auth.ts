import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/drizzle/db"; // your drizzle instance
import { username } from "better-auth/plugins/username";

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    session: {
        cookieCache: {
            enabled: true,
            maxAge: 60 * 5,
        },
    },
    plugins: [
        username()
    ],

    trustedOrigins: [
        "http://localhost:3000",
        "http://localhost:3001",
    ],

    database: drizzleAdapter(db, {
        provider: "pg",
    }),
});