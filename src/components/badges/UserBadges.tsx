import type { Membership } from '@/types/membership'
import { PremiumBadge } from './PremiumBadge'
import { VerifiedBadge } from './VerifiedBadge'

// The badges next to a name: verified and premium are independent, either, both or none
export function UserBadges({ user }: { user: Pick<Membership, 'is_verified' | 'verification' | 'is_premium'> }) {
  return (
    <span className="inline-flex items-center gap-1 align-middle">
      {user.is_verified && user.verification && <VerifiedBadge kind={user.verification} />}
      {user.is_premium && <PremiumBadge />}
    </span>
  )
}
