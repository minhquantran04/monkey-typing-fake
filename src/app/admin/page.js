import { redirect } from "next/navigation";
import AdminDashboard from "@/src/components/pages/admin/AdminDashboard";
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

  const { data: profile, error: profileError } = await getProfile(supabase, user.id);

  if (profileError) {
    console.error("Error fetching profile:", profileError);
    redirect("/");
  }

  if (profile?.role !== "admin") {
    redirect("/");
  }

  return <AdminDashboard />;
}
