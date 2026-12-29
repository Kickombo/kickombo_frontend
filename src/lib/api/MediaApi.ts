import { AppError } from '@/lib/errors/AppError'
import type { ProbedFile } from '@/lib/media/MediaProbe'
import { ApiClient } from './ApiClient'

interface UploadTicket {
  media: { id: string; url: string }
  upload: { url: string; method: 'PUT'; headers: Record<string, string> }
}

/** Uploads: announce, send the bytes straight to storage, confirm (backend guide 0005) */
export class MediaApi {
  constructor(private client: ApiClient) {}

  async upload(file: File, info: ProbedFile): Promise<string> {
    const { media, upload } = (await this.client.post<UploadTicket>('/api/media/uploads', info)).data
    // The upload link carries its own permission; our token must not go to the storage host
    const sent = await fetch(upload.url, { method: upload.method, headers: upload.headers, body: file }).catch(() => null)
    if (!sent?.ok) throw new AppError('MEDIA_UPLOAD_MISSING')
    await this.client.post(`/api/media/${media.id}/confirm`, {})
    return media.id
  }
}
