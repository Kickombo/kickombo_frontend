import { AppError } from '@/lib/errors/AppError'

// An error response from the Kickombo REST API: { success: false, code, message, details? }
export class ApiError extends AppError {
  constructor(
    code: string,
    readonly status: number,
    backendMessage: string,
    readonly details?: unknown
  ) {
    super(code, {}, backendMessage)
    this.name = 'ApiError'
  }
}
