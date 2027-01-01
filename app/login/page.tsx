import AuthPanel from "@/components/AuthPanel";
export const metadata = { title: "Sign In", robots: { index: false, follow: false } };
export default function LoginPage() { return <AuthPanel mode="login" />; }
