import { SvelteKitAuth } from "@auth/sveltekit";
import GitHub from "@auth/sveltekit/providers/github";

export const { handle, signIn } = SvelteKitAuth({
  providers: [GitHub({ issuer: "https://github.com/login/oauth" })],
  trustHost: true,
});
