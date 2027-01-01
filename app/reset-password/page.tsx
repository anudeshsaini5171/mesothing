import AuthPanel from "@/components/AuthPanel";
export const metadata = { title: "Reset Password", robots: { index: false, follow: false } };
export default function ResetPasswordPage() { return <AuthPanel mode="reset" />; }
