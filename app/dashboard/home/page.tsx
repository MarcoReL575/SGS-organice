import { Role } from "@/src/features/auth/lib/session";
import GridStatsSupervisor from "@/src/features/services/components/GridStatsSupervisor";
import SectionNextServices from "@/src/features/services/components/SectionNextServices";
import SectionRevServices from "@/src/features/services/components/SectionRevServices";
import { servicioService } from "@/src/features/services/services/servicioService";
import { requireAuth } from "@/src/lib/session";
import { Suspense } from "react";

async function HomePageContent() {
  const { user } = await requireAuth();
  const [{services: revServices}, {services: nextServices}] = await Promise.all([
    await servicioService.getRevLastServices(user.role as Role), 
    servicioService.getCurrentLastServices(user.role as Role)
  ]);

  return (
    <>
      <header className="mb-10">
        <h2 className="text-3xl font-semibold capitalize">Dashboard Administrativo: {user.role}</h2>
        <h1 className="text-2xl font-semibold text-gray-500">Bienvenido(a), <span>{user.name}</span></h1>
      </header>
      <main className="space-y-8">
        <GridStatsSupervisor userRole={user.role as Role} />
        <div className="grid grid-cols-2 gap-4">
          <SectionRevServices services={revServices} />
          <SectionNextServices nextServices={nextServices} />
        </div>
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
