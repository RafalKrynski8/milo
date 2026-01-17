import { getUserProgress } from "../academy/actions";
import StreakCounter from "@/components/gamification/StreakCounter";
import DashboardMobileMenu from "@/components/ui/DashboardMobileMenu";
import DashboardSidebarNav from "@/components/ui/DashboardSidebarNav";
import ThemeToggle from "@/components/ui/ThemeToggle";
import XPBar from "@/components/gamification/XPBar";
import Link from 'next/link';
import { createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { signOut } from '../login/actions';
import { CardRoot, CardHeader, CardIcon, CardContent, CardTitle, CardDescription, CardBadge } from '@/components/ui/card';
import { GraduationCap, Book, Dumbbell, Radio } from 'lucide-react';

export default async function DashboardPage() {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    const progress = await getUserProgress();

    return (
        <div className="min-h-dvh bg-stone-50 flex flex-col md:flex-row">
            <header className="md:hidden bg-milo-kaki-700 text-white shadow-lg">
                <div className="flex items-center justify-between px-4 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold">
                            MI
                        </div>
                        <div>
                            <h1 className="font-bold text-lg leading-tight">MILO</h1>
                            <p className="text-xs text-milo-sand-500">Espace Personnel</p>
                        </div>
                    </div>
                    <DashboardMobileMenu
                        streak={progress?.streak_current ?? null}
                        onSignOut={signOut}
                    />
                </div>
            </header>

            <aside className="hidden md:flex w-64 bg-milo-kaki-700 text-white flex-col min-h-0">
                <div className="p-6 border-b border-milo-kaki-600">
                    <h1 className="text-2xl font-bold">MILO</h1>
                    <p className="text-sm text-milo-sand-500">Espace Personnel</p>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto">
                    <DashboardSidebarNav className="p-4" />
                </div>

                <div className="p-4 border-t border-milo-kaki-600 space-y-3">
                    {progress && <StreakCounter streak={progress.streak_current || 0} />}
                    <ThemeToggle
                        showLabel
                        className="w-full justify-center border-white/20 bg-white/10 text-white hover:bg-white/20"
                    />
                    <form action={signOut}>
                        <button className="w-full px-4 py-2 bg-milo-kaki-600 rounded-lg hover:bg-milo-kaki-500 transition text-sm text-left flex justify-center">
                            Déconnexion
                        </button>
                    </form>
                </div>
            </aside>

            <main className="flex-1 overflow-auto">
                <div className="container mx-auto px-4 py-8">
                {/* Welcome Section */}
                <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-title heading-shadow text-milo-kaki-700 mb-2">
                            Bonjour, {(profile?.first_name || "Soldat")}
                        </h2>
                        <p className="text-lead text-gray-600">
                            Bienvenue sur votre tableau de bord opérationnel.
                        </p>
                    </div>
                    {progress && (
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200 min-w-[300px]">
                            <XPBar xp={progress.xp_total || 0} level={progress.level || 1} />
                        </div>
                    )}
                </div>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* Card: Standards */}
                    <CardRoot href="/encyclopedie/standards" color="kaki">
                        <CardHeader>
                            <CardIcon><Dumbbell size={24} /></CardIcon>
                        </CardHeader>
                        <CardContent>
                            <CardTitle>Standards Physiques</CardTitle>
                            <CardDescription>
                                Consultez vos objectifs et les barèmes officiels.
                            </CardDescription>
                        </CardContent>
                    </CardRoot>

                    {/* Card: Encyclopédie */}
                    <div className="relative group h-full">
                        <CardRoot href="/encyclopedie" color="kaki">
                            <CardHeader>
                                <CardIcon><Book size={24} /></CardIcon>
                            </CardHeader>
                            <CardContent>
                                <CardTitle>Savoir du Soldat</CardTitle>
                                <CardDescription>
                                    Accédez au manuel de référence PIM.
                                </CardDescription>
                            </CardContent>
                        </CardRoot>
                        {profile?.role === 'admin' && (
                            <a href="/admin/encyclopedie" className="absolute top-6 right-6 z-10 text-xs font-bold text-milo-kaki-600 hover:underline">
                                ⚙️ Admin
                            </a>
                        )}
                    </div>

                    {/* Card: Drill OTAN */}
                    <CardRoot href="/outils/drill-otan" color="kaki">
                        <CardHeader>
                            <CardIcon><Radio size={24} /></CardIcon>
                        </CardHeader>
                        <CardContent>
                            <CardTitle>Drill OTAN</CardTitle>
                            <CardDescription>
                                Entraînement intensif à l'alphabet radio.
                            </CardDescription>
                        </CardContent>
                    </CardRoot>

                    {/* Card: Academy */}
                    <CardRoot href="/academy" color="indigo">
                        <CardHeader>
                            <CardIcon><GraduationCap size={24} /></CardIcon>
                            <div className="ml-auto">
                                <CardBadge variant="new">New</CardBadge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle>Milo Academy</CardTitle>
                            <CardDescription>
                                Quiz Grades, Tests Psychotechniques, et plus.
                            </CardDescription>
                        </CardContent>
                    </CardRoot>

                </div>
                </div>
            </main>
        </div>
    );
}
