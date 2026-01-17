import { GraduationCap, Brain, Radio } from 'lucide-react';
import { CardRoot, CardHeader, CardIcon, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { PageHeaderRoot, PageHeaderTitle, PageHeaderDescription } from '@/components/ui/page-header';

export default function AcademyHubPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <PageHeaderRoot>
                <PageHeaderTitle>Milo <span className="text-milo-blue-600">Academy</span></PageHeaderTitle>
                <PageHeaderDescription>
                    Centre de formation et de sélection. Préparez-vous pour le terrain.
                </PageHeaderDescription>
            </PageHeaderRoot>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* 1. Gamification / Grades */}
                <CardRoot href="/academy/grades" color="kaki">
                    <CardHeader>
                        <CardIcon><GraduationCap size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Quiz des Grades</CardTitle>
                        <CardDescription>
                            Maîtrisez la hiérarchie militaire. Gagnez de l'XP en identifiant les grades.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <span className="text-sm font-bold text-milo-kaki-700 group-hover:text-milo-kaki-900 transition-colors">
                            Jouer maintenant →
                        </span>
                    </CardFooter>
                </CardRoot>

                {/* 2. Cognitive Tests */}
                <CardRoot href="/academy/cognitive" color="blue">
                    <CardHeader>
                        <CardIcon><Brain size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Centre de Sélection</CardTitle>
                        <CardDescription>
                            Tests Psychotechniques officiels (BTCA). Numérique, Spatial, Mémoire.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <span className="text-sm font-bold text-milo-blue-700 group-hover:text-milo-blue-900 transition-colors">
                            S'entraîner →
                        </span>
                    </CardFooter>
                </CardRoot>

                {/* Coming Soon: Procedures Radio */}
                <div className="md:col-span-2">
                    <CardRoot color="stone">
                        <div className="flex items-center gap-6">
                            <CardIcon><Radio size={24} /></CardIcon>
                            <div className="flex-1">
                                <CardTitle className="mb-0 text-gray-500">Procédures Radio</CardTitle>
                                <CardDescription className="text-gray-400">
                                    Module de simulation de communication tactique. Bientôt disponible.
                                </CardDescription>
                            </div>
                        </div>
                    </CardRoot>
                </div>

            </div>
        </div>
    );
}
