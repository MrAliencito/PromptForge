import { ResetPasswordForm } from "@/components/forms/auth-forms";

export default async function ResetPasswordPage({
  searchParams
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const token = (await searchParams).token ?? "";

  return <ResetPasswordForm token={token} />;
}
