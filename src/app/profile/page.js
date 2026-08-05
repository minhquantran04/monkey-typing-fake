import { redirect } from "next/navigation";
import ProfilePage from "@/src/components/pages/user/ProfilePage";
import { createSupabaseServerClient } from "@/src/configs/supabase";
import { getProfile } from "@/src/routes/admin";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await getProfile(supabase, user.id);

  return <ProfilePage user={user} profile={profile} />;
}
