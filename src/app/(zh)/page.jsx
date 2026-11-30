import Profile from "../../components/Profile";
import { pageMetadata } from "../../lib/site";
export const metadata = pageMetadata(
  "zh-CN",
  "/",
  "李俊辉",
  "李俊辉的个人网站。记录软件开发、阅读与投资。",
);
export default function Home() {
  return <Profile lang="zh-CN" />;
}
