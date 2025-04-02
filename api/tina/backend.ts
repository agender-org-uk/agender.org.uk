import { TinaNodeBackend, LocalBackendAuthProvider } from "@tinacms/datalayer";
import { TinaAuthJSOptions, AuthJsBackendAuthProvider } from "tinacms-authjs";
import GitHub from "next-auth/providers/github";
import databaseClient from "../../tina/__generated__/databaseClient";
import { IncomingMessage, ServerResponse } from "http";

const isLocal = process.env.TINA_PUBLIC_IS_LOCAL === "true";

export const NextAuthOptions = TinaAuthJSOptions({
  databaseClient: databaseClient,
  secret: process.env.NEXTAUTH_SECRET || "",
  debug: true,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    }),
  ],
});

const handler = TinaNodeBackend({
  authProvider: isLocal
    ? LocalBackendAuthProvider()
    : AuthJsBackendAuthProvider({
        authOptions: NextAuthOptions,
      }),
  databaseClient,
});

export default (req: IncomingMessage, res: ServerResponse) => {
  // Modify the request here if you need to
  return handler(req, res);
};
