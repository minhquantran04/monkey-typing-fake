import Home from "@/src/components/pages/Home";
import { createSupabaseServerClient } from "@/src/configs/supabase";
import { getRandomSampleText } from "@/src/routes/game";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <Home user={user} />;
  }

  const { data, error } = await getRandomSampleText(supabase);

  return (
    <Home
      user={user}
      initialSampleText={data?.content ?? ""}
      initialSampleTextError={error ?? ""}
    />
  );
}
