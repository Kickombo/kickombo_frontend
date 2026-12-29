import { redirect } from 'next/navigation'

// The signed-in home moved to /home (decision F4)
export default function DashboardPage() {
  redirect('/home')
}
