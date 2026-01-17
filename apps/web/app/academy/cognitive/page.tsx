import Link from 'next/link';
import { Calculator, Compass, Brain, Scale, Eye } from 'lucide-react';
import { CardRoot, CardHeader, CardIcon, CardContent, CardTitle, CardDescription, CardFooter, CardBadge } from '@/components/ui/card';
import { PageHeaderRoot, PageHeaderKicker, PageHeaderTitle, PageHeaderDescription } from '@/components/ui/page-header';

export default function CognitiveHubPage() {
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <PageHeaderRoot>
                <PageHeaderKicker>Centre de Sélection</PageHeaderKicker>
                <PageHeaderTitle>Tests Psychotechniques <span className="text-milo-blue-600">BTCA</span></PageHeaderTitle>
                <PageHeaderDescription>
                    Entraînez votre cerveau aux épreuves de sélection officielles de la Défense.
                    Vitesse, Précision, Logique.
                </PageHeaderDescription>
            </PageHeaderRoot>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* 1. Numérique */}
                <CardRoot href="/academy/cognitive/numeric" color="blue">
                    <CardHeader>
                        <CardIcon><Calculator size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Aisance Numérique</CardTitle>
                        <CardDescription>
                            Calcul mental rapide. Comparez deux résultats et décidez lequel est le plus grand.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <CardBadge variant="default">Débloqué</CardBadge>
                    </CardFooter>
                </CardRoot>

                {/* 2. Spatial */}
                <CardRoot href="/academy/cognitive/spatial" color="purple">
                    <CardHeader>
                        <CardIcon><Compass size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Orientation Spatiale</CardTitle>
                        <CardDescription>
                            Représentation mentale. Identifiez la grille qui respecte les règles.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <CardBadge variant="default">Débloqué</CardBadge>
                    </CardFooter>
                </CardRoot>

                {/* 3. Mémoire */}
                <CardRoot href="/academy/cognitive/memory" color="pink">
                    <CardHeader>
                        <CardIcon><Brain size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Mémoire des Mots</CardTitle>
                        <CardDescription>
                            Associations et catégories. Retenez les règles puis vérifiez les mots.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <CardBadge variant="default">Débloqué</CardBadge>
                    </CardFooter>
                </CardRoot>

                {/* 4. Raisonnement */}
                <CardRoot href="/academy/cognitive/reasoning" color="orange">
                    <CardHeader>
                        <CardIcon><Scale size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Raisonnement</CardTitle>
                        <CardDescription>
                            Logique verbale et déductions rapides. Qui est le plus grand ?
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <CardBadge variant="default">Débloqué</CardBadge>
                    </CardFooter>
                </CardRoot>

                {/* 5. Erreurs */}
                <CardRoot href="/academy/cognitive/perception" color="red">
                    <CardHeader>
                        <CardIcon><Eye size={24} /></CardIcon>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Détection d'Erreurs</CardTitle>
                        <CardDescription>
                            Vitesse et précision visuelle. Trouvez les différences entre les codes.
                        </CardDescription>
                    </CardContent>
                    <CardFooter>
                        <CardBadge variant="default">Débloqué</CardBadge>
                    </CardFooter>
                </CardRoot>

            </div>
        </div>
    );
}
