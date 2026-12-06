import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthForm } from "@/components/store/AuthForm";
import { registerAction } from "@/app/actions/auth";

export const metadata = { title: "Create account" };

export default async function RegisterPage() {
  const session = await getSession();
  if (session) redirect("/account");
  return (
    <div className="site-container flex min-h-[70vh] items-center justify-center py-14">
      <AuthForm action={registerAction} mode="register" />
    </div>
  );
}
