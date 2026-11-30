import { ComposerModal } from '@/components/composer/ComposerModal'
import { BottomTabs } from './BottomTabs'
import { FloatingKickButton } from './FloatingKickButton'
import { LeftNav } from './LeftNav'
import { MobileHeader } from './MobileHeader'
import { RightRail } from './RightRail'
import { NotificationsLive } from '@/components/notifications/NotificationsLive'
import { ReportDialog } from '@/components/safety/ReportDialog'
import { Notice } from '@/components/ui/Notice'
import { ViewReporter } from '@/components/views/ViewReporter'

interface AppShellProps {
  children: React.ReactNode
  rail?: React.ReactNode
}

/**
 * The signed-in frame from the concept: three columns on the web (nav, main,
 * right rail), one column with a header, tab bar and "+" button on phones.
 */
export function AppShell({ children, rail }: AppShellProps) {
  return (
    <div className="min-h-screen bg-ink text-fg">
      <div className="mx-auto flex max-w-[1280px] justify-center">
        <div className="hidden md:block">
          <LeftNav />
        </div>
        <main className="min-h-screen w-full min-w-0 max-w-[600px] pb-[74px] md:border-x md:border-line md:pb-0">
          <MobileHeader />
          {children}
        </main>
        <RightRail>{rail}</RightRail>
      </div>
      <FloatingKickButton />
      <BottomTabs />
      <ComposerModal />
      <NotificationsLive />
      <ReportDialog />
      <Notice />
      <ViewReporter />
    </div>
  )
}
