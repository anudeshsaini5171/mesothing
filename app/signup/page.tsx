import AuthPanel from "@/components/AuthPanel";
export const metadata = { title: "Create Account", robots: { index: false, follow: false } };
export default function SignupPage() { return <AuthPanel mode="signup" />; }
