import { createServerClient } from "@/lib/supabase/server";
import GradesGame from "./GradesGame";
import { redirect } from "next/navigation";

export default async function GradesAcademyPage() {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect('/login');

    const { data: ranks } = await supabase
        .from('ranks')
        .select('*');

    if (!ranks || ranks.length === 0) {
        return <div className="p-8">Aucune donnée de grades trouvée. Veuillez contacter l'admin.</div>;
    }

    return (
        <div className="min-h-dvh bg-stone-50 md:py-8">
            <GradesGame ranks={ranks} />
        </div>
    );
}
