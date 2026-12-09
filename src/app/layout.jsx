import "../styles/global.css";
import Shell from "../components/Shell";

export const metadata = {
  metadataBase: new URL("https://lijunhui.me"),
  title: { default: "李俊辉", template: "%s | 李俊辉" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
    shortcut: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function Layout({ children }) {
  return <Shell>{children}</Shell>;
}
