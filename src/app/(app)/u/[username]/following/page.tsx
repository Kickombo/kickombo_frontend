'use client'

import { use } from 'react'
import { FollowListPage } from '@/components/profile/FollowListPage'

export default function FollowingPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params)
  return <FollowListPage username={decodeURIComponent(username)} kind="following" />
}
