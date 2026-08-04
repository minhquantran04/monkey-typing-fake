import Home from "@/features/home/Home";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { getRandomSampleText } from "@/features/game/queries";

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
