import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: {
    default: "AlgoVix — Navigate your way to mastery.",
    template: "%s · AlgoVix",
  },
  description:
    "AlgoVix is an AI-powered DSA and competitive programming platform. Navigate your way to mastery with practice shaped by your own solve history.",
  applicationName: "AlgoVix",
  category: "education",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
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
