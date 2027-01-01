import AuthPanel from "@/components/AuthPanel";
export const metadata = { title: "Forgot Password", robots: { index: false, follow: false } };
export default function ForgotPasswordPage() { return <AuthPanel mode="forgot" />; }
