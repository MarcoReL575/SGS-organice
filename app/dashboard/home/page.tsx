import { Role } from "@/src/features/auth/lib/session";
import SectionDashboardAdmin from "@/src/features/admin/components/SectionDashboardAdmin";
import SectionDashboardSupervisor from "@/src/features/services/components/SectionDashboardSupervisor";
import { requireAuth } from "@/src/lib/session";
import { optionRoles } from "@/src/shared/db/optionRoles";
import { Suspense } from "react";

interface Props {
  searchParams?: Promise<{ month?: string; year?: string }>;
}

async function HomePageContent({ searchParams }: Props) {
  const { user } = await requireAuth();
  const role = optionRoles.find((option)=> option.value === user.role);

  return (
    <>
      <header className="mb-10">
        <h2 className="text-3xl font-semibold capitalize flex items-center justify-between">
          {user.role === 'admin' ? 'Dashboard Administrativo' : 'Dashboard'}
        </h2>
        <h1 className="text-2xl font-semibold text-gray-500">Bienvenido(a), <span>{user.name}</span> tu rol es: {role?.label}.</h1>
      </header>
      <main className="space-y-8">
        {
          user.role === 'admin' && <SectionDashboardAdmin userRole={user.role as Role} searchParams={searchParams} />
        }
        {
          user.role === 'supervisor' && <SectionDashboardSupervisor userRole={user.role as Role} searchParams={searchParams} />
        }
      </main>
    </>
  )
}

export default async function HomePage({ searchParams }: Props) {

  return (
    <>
      <Suspense>
        <HomePageContent searchParams={searchParams} />
      </Suspense>
    </>
  )
}
