import { redirect } from "next/navigation";
import History from "@/features/game/History";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { getScoresForUser } from "@/features/game/queries";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: scores } = await getScoresForUser(supabase, user.id);

  return <History scores={scores ?? []} />;
}
