import type { Metadata } from "next";
import { Lexend, Montserrat } from "next/font/google";
import "./globals.css";

/*
 * The design uses "Cocogoose Pro" (a commercial font) for all text.
 * Until the licensed font files are added, Lexend is used as the closest free
 * stand-in. To switch: put the .woff2 files in app/fonts/ and replace this with
 * next/font/local using the same `variable` name.
 * Weight mapping: UltraLight=200, Light=300, SemiLight=400, Regular=500.
 */
const display = Lexend({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
});

/* Numbers (01–04, stats) use Montserrat in the design */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Kherad Capital — Quantitative Hedge Fund & Wealth Management",
  description:
    "Kherad Capital combines quantitative research, financial engineering, and systematic execution to make investment decisions more consistent.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Enables the entrance-animation initial states only when JS runs */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="min-h-full">
{children}</body>
    </html>
  );
}
