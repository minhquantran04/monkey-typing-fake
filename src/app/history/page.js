import { redirect } from "next/navigation";
import ViewHistoryScorePage from "@/src/components/pages/user/ViewHistoryScorePage";
import { createSupabaseServerClient } from "@/src/configs/supabase";
import { getScoresForUser } from "@/src/routes/game";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: scores } = await getScoresForUser(supabase, user.id);

  return <ViewHistoryScorePage scores={scores ?? []} />;
}
