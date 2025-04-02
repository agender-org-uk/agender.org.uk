import NextAuth from "next-auth";
import { NextAuthOptions } from "../../../api/tina/backend";

export default (req, res) => {
  return NextAuth(NextAuthOptions)(req, res);
};
