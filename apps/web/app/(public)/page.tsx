import Link from "next/link";

export default function HomePage() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-16">
            {/* Hero Section */}
            <section className="text-center mb-12 md:mb-20">
                <h1 className="text-hero heading-shadow text-milo-kaki-700 mb-4 px-2">
                    Bienvenue sur Milo
                </h1>
                <p className="text-lead text-gray-600 max-w-2xl mx-auto px-4">
                    Votre compagnon digital pour la vie militaire. Encyclopédie, standards physiques,
                    et outils tactiques toujours à portée de main.
                </p>
            </section>

            {/* Feature Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16 max-w-6xl mx-auto">
                {/* Encyclopédie */}
                <Link href="/encyclopedie" className="group block h-full">
                    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-milo-sand-500 hover:shadow-xl transition h-full flex flex-col">
                        <div className="text-4xl mb-4">📚</div>
                        <h3 className="text-h3 font-bold text-milo-kaki-700 mb-2 group-hover:text-milo-kaki-500">
                            Encyclopédie
                        </h3>
                        <p className="text-gray-600 flex-grow text-sm md:text-base">
                            Tout le savoir militaire dans votre poche. Grades, Tactique, Règlements.
                        </p>
                        <span className="text-milo-kaki-600 font-bold mt-4 block group-hover:underline">Consulter →</span>
                    </div>
                </Link>

                {/* Standards */}
                <Link href="/encyclopedie/standards" className="group block h-full">
                    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-milo-sand-500 hover:shadow-xl transition h-full flex flex-col">
                        <div className="text-4xl mb-4">💪</div>
                        <h3 className="text-h3 font-bold text-milo-kaki-700 mb-2 group-hover:text-milo-kaki-500">
                            Standards
                        </h3>
                        <p className="text-gray-600 flex-grow text-sm md:text-base">
                            Préparez-vous physiquement. Barèmes officiels et suivi de progression.
                        </p>
                        <span className="text-milo-kaki-600 font-bold mt-4 block group-hover:underline">Voir les Barèmes →</span>
                    </div>
                </Link>

                {/* Outils */}
                <Link href="/outils/drill-otan" className="group block h-full">
                    <div className="bg-white p-6 md:p-8 rounded-xl shadow-md border border-milo-sand-500 hover:shadow-xl transition h-full flex flex-col">
                        <div className="text-4xl mb-4">📡</div>
                        <h3 className="text-h3 font-bold text-milo-kaki-700 mb-2 group-hover:text-milo-kaki-500">
                            Outils
                        </h3>
                        <p className="text-gray-600 flex-grow text-sm md:text-base">
                            Drill OTAN, Convertisseur MGRS et outils de terrain indispensables.
                        </p>
                        <span className="text-milo-kaki-600 font-bold mt-4 block group-hover:underline">S'entraîner →</span>
                    </div>
                </Link>
            </section>

            {/* CTA */}
            <section className="text-center bg-milo-kaki-500 text-white p-8 md:p-12 rounded-xl">
                <h2 className="text-title heading-shadow mb-4">Prêt à commencer ?</h2>
                <p className="mb-6 text-milo-sand-500 text-lead px-2">
                    Connectez-vous pour accéder à tous les outils et suivre votre progression.
                </p>
                <Link
                    href="/login"
                    className="inline-block px-6 py-3 md:px-8 bg-white text-milo-kaki-700 font-bold rounded-lg hover:bg-milo-sand-500 transition w-full md:w-auto"
                >
                    Se connecter
                </Link>
            </section>
        </div>
    );
}
