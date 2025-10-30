import { betterAuth } from "better-auth";
import { oidcProvider } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  appName: "BuildWithAngga SSO Provider",
  appLogo: "https://buildwithangga.com/themes/front/images/logo_bwa_new.svg",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,
  plugins: [
    oidcProvider({
      loginPage: "/auth/sign-in",
      consentPage: "/auth/consent",
      metadata: {
        issuer: process.env.OIDC_ISSUER || "http://localhost:3000",
      },
      requirePKCE: false, // false untuk development
    }),
  ],
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
  },
});
