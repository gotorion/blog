import localFont from "next/font/local";

export const sans = localFont({
  src: "../fonts/AnthropicSansWebText.ttf",
  variable: "--font-sans-latin",
  display: "swap",
  fallback: ["system-ui", "PingFang SC", "Microsoft YaHei", "sans-serif"],
  declarations: [
    { prop: "unicode-range", value: "U+0000-00FF,U+2000-206F,U+20A0-20CF,U+2100-214F" },
  ],
});

export const serif = localFont({
  src: "../fonts/AnthropicSerifWebText.ttf",
  variable: "--font-serif-latin",
  display: "swap",
  fallback: ["Noto Serif SC", "Songti SC", "serif"],
  declarations: [
    { prop: "unicode-range", value: "U+0000-00FF,U+2000-206F,U+20A0-20CF,U+2100-214F" },
  ],
});

export const mono = localFont({
  src: "../fonts/AnthropicMonoWeb.ttf",
  variable: "--font-mono-latin",
  display: "swap",
  fallback: ["ui-monospace", "Consolas", "monospace"],
});
