import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthForm } from "@/components/store/AuthForm";
import { loginAction } from "@/app/actions/auth";

export const metadata = { title: "Log in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/account");
  const { next } = await searchParams;
  return (
    <div className="site-container flex min-h-[70vh] items-center justify-center py-14">
      <AuthForm action={loginAction} mode="login" next={next} />
    </div>
  );
}
