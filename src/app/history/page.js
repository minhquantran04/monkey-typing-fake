import { redirect } from "next/navigation";
import History from "@/src/components/pages/History";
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

  return <History scores={scores ?? []} />;
}
