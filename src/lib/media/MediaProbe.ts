import { AppError } from '@/lib/errors/AppError'

export interface ProbedFile {
  kind: 'IMAGE' | 'VIDEO'
  mime_type: string
  size_bytes: number
  width?: number
  height?: number
  duration_ms?: number
}

/** Reads what the backend wants to know about a file before upload: type, size, dimensions, length */
export class MediaProbe {
  static async probe(file: File): Promise<ProbedFile> {
    const base = { mime_type: file.type, size_bytes: file.size }
    if (file.type.startsWith('image/')) return { kind: 'IMAGE', ...base, ...(await MediaProbe.imageSize(file)) }
    if (file.type.startsWith('video/')) return { kind: 'VIDEO', ...base, ...(await MediaProbe.videoInfo(file)) }
    throw new AppError('MEDIA_TYPE_NOT_ALLOWED', { types: '' })
  }

  private static imageSize(file: File): Promise<{ width?: number; height?: number }> {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file)
      const image = new Image()
      image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight })
      image.onerror = () => resolve({})
      image.src = url
    })
  }

  private static videoInfo(file: File): Promise<{ width?: number; height?: number; duration_ms?: number }> {
    return new Promise((resolve) => {
      const video = document.createElement('video')
      video.preload = 'metadata'
      video.onloadedmetadata = () =>
        resolve({ width: video.videoWidth, height: video.videoHeight, duration_ms: Math.round(video.duration * 1000) })
      video.onerror = () => resolve({})
      video.src = URL.createObjectURL(file)
    })
  }
}
