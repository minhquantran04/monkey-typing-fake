import LoginForm from "@/src/components/auth/LoginForm";

export default async function Page({ searchParams }) {
  const { error } = await searchParams;

  return <LoginForm error={error} />;
}
