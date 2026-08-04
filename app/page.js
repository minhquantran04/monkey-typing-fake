import Home from "@/components/pages/Home";
import { createSupabaseServerClient } from "@/utils/supabase/server";

export default async function Page() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return <Home user={user} />;
}
