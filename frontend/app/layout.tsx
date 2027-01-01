import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: {
    default: "DSA/CP Trainer",
    template: "%s · DSA/CP Trainer",
  },
  description:
    "Deliberate practice for competitive programming. Import your solve history, see where you are actually weak, and get told what to solve next.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      {/* AuthProvider wraps everything, including /login and /register. Those
          pages need to know whether a session already exists so they can send
          an already-signed-in visitor straight to the dashboard rather than
          showing them a form they do not need. */}
      <body className="bg-paper text-ink flex min-h-full flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
