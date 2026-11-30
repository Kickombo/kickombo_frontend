import { ApiClient } from './ApiClient'

export type ReportReason = 'SPAM' | 'ABUSE' | 'HATE' | 'MISINFORMATION' | 'OTHER'
export type ReportTarget = { kick_id: string } | { user_id: string }

/** Reports go over REST (backend guide 0011) */
export class ReportApi {
  constructor(private client: ApiClient) {}

  async report(target: ReportTarget, reason: ReportReason, details?: string): Promise<void> {
    await this.client.post('/api/reports', { ...target, reason, details: details?.trim() || undefined })
  }
}
