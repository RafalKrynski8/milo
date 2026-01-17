export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-title heading-shadow text-milo-kaki-700 mb-8">
                Dashboard
            </h1>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                    <div className="text-3xl font-bold text-gray-800 mb-2">24</div>
                    <div className="text-sm text-gray-600">Grades</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
                    <div className="text-3xl font-bold text-gray-800 mb-2">12</div>
                    <div className="text-sm text-gray-600">Standards Physiques</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500">
                    <div className="text-3xl font-bold text-gray-800 mb-2">156</div>
                    <div className="text-sm text-gray-600">Utilisateurs</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-red-500">
                    <div className="text-3xl font-bold text-gray-800 mb-2">1.2k</div>
                    <div className="text-sm text-gray-600">Consultations</div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h2 className="text-h3 font-bold text-gray-800 mb-4">Actions Rapides</h2>
                <div className="flex gap-4">
                    <a
                        href="/admin/grades"
                        className="px-6 py-3 bg-milo-kaki-500 text-white rounded-lg hover:bg-milo-kaki-600 transition font-semibold"
                    >
                        + Ajouter un Grade
                    </a>
                    <a
                        href="/admin/standards"
                        className="px-6 py-3 bg-milo-kaki-500 text-white rounded-lg hover:bg-milo-kaki-600 transition font-semibold"
                    >
                        + Ajouter un Standard
                    </a>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-h3 font-bold text-gray-800 mb-4">Activité Récente</h2>
                <div className="space-y-3">
                    {[
                        { action: "Grade 'Sergent-Major' modifié", time: "Il y a 2h" },
                        { action: "Nouveau standard physique ajouté", time: "Il y a 5h" },
                        { action: "15 nouveaux utilisateurs inscrits", time: "Hier" },
                    ].map((activity, idx) => (
                        <div key={idx} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                            <span className="text-gray-700">{activity.action}</span>
                            <span className="text-sm text-gray-500">{activity.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
