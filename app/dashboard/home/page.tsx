import GridStatsSupervisor from "@/src/features/services/components/GridStatsSupervisor";
import { requireAuth } from "@/src/lib/session";
import { Suspense } from "react";

async function HomePageContent() {
  const { user } = await requireAuth();

  return (
    <>
      <header className="mb-10">
        <h2 className="text-3xl font-semibold capitalize">Dashboard Administrativo: {user.role}</h2>
        <h1 className="text-2xl font-semibold text-gray-500">Bienvenido(a), <span>{user.name}</span></h1>
      </header>
      <main className="grid grid-cols-2 md:grid-cols-2 gap-4 lg:grid-cols-4">
          {
            user.role === 'supervisor' && <GridStatsSupervisor userRole={user.role} />
          }
      </main>
    </>
  )
}

export default async function HomePage() {

  return (
    <>
      <Suspense>
        <HomePageContent />
      </Suspense>
    </>
  )
}
