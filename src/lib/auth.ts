import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);


const db = client.db("BookNookDB");

// BETTER_AUTH_URL is the primary/fallback URL and the fixed JWT issuer and audience.
const authOrigin = new URL(process.env.BETTER_AUTH_URL!).origin;
const approvedUrls = [authOrigin, ...(process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(",") ?? [])]
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => {
        const url = new URL(value);
        if (!["http:", "https:"].includes(url.protocol) || url.hostname.includes("*")) {
            throw new Error(`Invalid auth origin: ${value}. Use an exact http(s) origin.`);
        }
        return url;
    });

export const auth = betterAuth({
    baseURL: {
        allowedHosts: approvedUrls.map((url) => url.host),
        fallback: authOrigin,
    },
    trustedOrigins: approvedUrls.map((url) => url.origin),
    // With a dynamic baseURL this would otherwise depend on NODE_ENV, renaming session cookies.
    advanced: { useSecureCookies: authOrigin.startsWith("https://") },

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
        autoSignIn: false,
    },

    socialProviders: {
        google: {
            clientId: process.env.BETTER_AUTH_GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.BETTER_AUTH_GOOGLE_CLIENT_SECRET as string,
        },
        github: { 
            clientId: process.env.BETTER_AUTH_GITHUB_CLIENT_ID as string, 
            clientSecret: process.env.BETTER_AUTH_GITHUB_CLIENT_SECRET as string, 
        }, 
    },

    database: mongodbAdapter(db, {
        client,
        transaction: false,
    }),
    plugins: [
        jwt({ jwt: { issuer: authOrigin, audience: authOrigin } }),
    ],
    session: {
        cookieCache: {
            enabled: true,
            strategy: 'jwt',
            maxAge: 7 * 24 * 60 * 60
        }
    }
});
