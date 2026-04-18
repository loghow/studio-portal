import { getCommission } from '@/lib/airtable'
import CommissionTracker from './CommissionTracker'

export default async function CommissionPage({ params }) {
  const { id } = await params
  const commission = await getCommission(id)

  if (!commission) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-400">Commission not found.</p>
      </div>
    )
  }

  return <CommissionTracker commission={commission} />
}