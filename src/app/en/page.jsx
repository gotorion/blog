import Profile from "../../components/Profile";
import { pageMetadata } from "../../lib/site";
export const metadata = pageMetadata(
  "en",
  "/",
  "Junhui Li",
  "Personal website of Junhui Li, a software engineer in Shanghai.",
);
export default function Home() {
  return <Profile lang="en" />;
}
