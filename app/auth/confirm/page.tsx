import AuthConfirm from "@/components/AuthConfirm";

export const metadata = {
  title: "Confirm Password Reset",
  robots: { index: false, follow: false },
};

export default async function AuthConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token_hash?: string; type?: string }>;
}) {
  const params = await searchParams;
  return <AuthConfirm tokenHash={params.token_hash ?? ""} type={params.type ?? ""} />;
}
