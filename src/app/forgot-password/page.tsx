import { AuthForm } from "@/components/store/AuthForm";
import { forgotPasswordAction } from "@/app/actions/customer";

export const metadata = { title: "Reset password" };

export default function ForgotPasswordPage() {
  return (
    <div className="site-container flex min-h-[70vh] items-center justify-center py-14">
      <AuthForm action={forgotPasswordAction} mode="forgot" />
    </div>
  );
}
