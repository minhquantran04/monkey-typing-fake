import LoginForm from "@/features/auth/LoginForm";

export default async function Page({ searchParams }) {
  const { error } = await searchParams;

  return <LoginForm error={error} />;
}
