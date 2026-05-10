// Landing redirects directly to the test environment.
// Once auth is added, this becomes the post-login destination.
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/test-environment");
}
