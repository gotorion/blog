import "../../styles/global.css";
import Shell from "../../components/Shell";
export const metadata = {
  metadataBase: new URL("https://lijunhui.me"),
  title: { default: "Junhui Li", template: "%s | Junhui Li" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
    apple: "/apple-touch-icon.png",
  },
};
export default function Layout({ children }) {
  return <Shell lang="en">{children}</Shell>;
}
