import { redirect } from "next/navigation";

/** 旧路由兼容：复习已经并入词库页，这里直接转过去 */
export default function ReviewPage() {
  redirect("/wordbank");
}
