// Mirrors the backend (backend/docs/frontend_guide/0003_roles_tiers_and_badges.md)

// What a user may do. Says nothing about plans or badges.
export type Role = 'ADMIN' | 'MODERATOR' | 'USER'

export type Tier = 'REGULAR' | 'PREMIUM'

// Kind of verified account: shown as the verified badge
export type Verification = 'ANALYST' | 'JOURNALIST' | 'SCOUT' | 'CLUB' | 'PLAYER'

export interface Membership {
  role: Role
  tier: Tier
  premium_until: string | null
  is_premium: boolean // computed by the backend, expiry included: use this for the badge
  verification: Verification | null
  is_verified: boolean // has a verification: use this for the badge
  email_verified: boolean // email confirmed only; unrelated to both badges
}
