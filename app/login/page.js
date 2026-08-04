import LoginForm from "@/components/pages/LoginForm";

export default async function Page({ searchParams }) {
  const { error } = await searchParams;

  return <LoginForm error={error} />;
}
