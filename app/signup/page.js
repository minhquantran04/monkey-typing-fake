import SignupForm from "@/components/pages/SignupForm";

export default async function Page({ searchParams }) {
  const { error } = await searchParams;

  return <SignupForm error={error} />;
}
