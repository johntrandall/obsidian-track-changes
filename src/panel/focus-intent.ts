// A one-shot focus request that waits for its target (cold verifier D6). After
// Approve, focus belongs on Withdraw approval, but the panel can render more
// than once before the approved state shows (the write's own refresh, a
// debounced re-render reading an editor not yet reloaded, the metadata cache
// event). The intent is armed at the click and taken only by the first render
// in which the target exists, within a short window, so a stale render never
// consumes it and a late one never steals focus minutes later. Pure.

export class FocusIntent {
  private until = 0;

  constructor(private readonly windowMs = 5000) {}

  /** Request focus on the target from now on. */
  arm(now: number = Date.now()): void {
    this.until = now + this.windowMs;
  }

  /** Drop the request (the action failed). */
  cancel(): void {
    this.until = 0;
  }

  get armed(): boolean {
    return this.until !== 0;
  }

  /**
   * Called by every render: true (and disarmed) when the request is live and
   * the target is in this render; an expired request is dropped.
   */
  take(targetPresent: boolean, now: number = Date.now()): boolean {
    if (this.until === 0) return false;
    if (now > this.until) {
      this.until = 0;
      return false;
    }
    if (!targetPresent) return false;
    this.until = 0;
    return true;
  }
}
