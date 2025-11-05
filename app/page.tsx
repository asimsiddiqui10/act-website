import { redirect } from "next/navigation";

// Redirect root to home page
export default async function Home() {
  redirect("/home");
}
