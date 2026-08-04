import { redirect } from "next/navigation";
import ViewScoresManagementPage from "@/src/components/pages/admin/scores/ViewScoresManagementPage";
import { createSupabaseServerClient } from "@/src/configs/supabase";
import { getProfile, getAllScores } from "@/src/routes/admin";

export default async function Page({ searchParams }) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam, 10) || 1);

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error: profileError } = await getProfile(supabase, user.id);

  // Check for profile fetch error or if user is not admin
  if (profileError) {
    console.error("Error fetching profile:", profileError);
    redirect("/");
  }

  if (profile?.role !== "admin") {
    redirect("/");
  }

  const { data: scores, count, error } = await getAllScores(supabase, { page });

  return <ViewScoresManagementPage scores={scores ?? []} page={page} totalCount={count ?? 0} error={error} />;
}
