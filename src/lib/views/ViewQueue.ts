/**
 * Kicks seen on this page, waiting to be reported (backend guide 0012).
 * Each id is queued once per page load; the server also ignores repeats within the day.
 */
class ViewQueue {
  private seen = new Set<string>()
  private pending: string[] = []

  add(kickId: string): void {
    if (this.seen.has(kickId)) return
    this.seen.add(kickId)
    this.pending.push(kickId)
  }

  /** Up to `max` ids to send now */
  take(max = 50): string[] {
    return this.pending.splice(0, max)
  }

  get size(): number {
    return this.pending.length
  }
}

export const viewQueue = new ViewQueue()
