import SignupForm from "@/src/components/auth/SignupForm";

export default async function Page({ searchParams }) {
  const { error } = await searchParams;

  return <SignupForm error={error} />;
}
