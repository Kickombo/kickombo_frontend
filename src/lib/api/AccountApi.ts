import { ApiClient } from './ApiClient'

/** Calls for the signed-in user's own account; tokens are refreshed as needed */
export class AccountApi {
  constructor(private client: ApiClient) {}

  async verifyEmail(code: string): Promise<void> {
    await this.client.post<null>('/api/auth/email/verify', { code })
  }

  /** The success code: VERIFICATION_SENT, or EMAIL_ALREADY_VERIFIED */
  async resendVerification(): Promise<string> {
    return (await this.client.post<null>('/api/auth/email/resend', {})).code
  }
}
