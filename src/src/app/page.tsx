import { Dashboard } from '@/components/Dashboard'
import { fetchYields } from '@/lib/api'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const yields = await fetchYields()
  
  return <Dashboard initialData={yields} />
}
