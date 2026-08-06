/// <reference lib="webworker" />
/* A small service-worker-side scheduler hook.
   This file is reserved for future use (e.g. periodic background sync)
   and is kept framework-agnostic so it can be consumed by the PWA workbox
   configuration without coupling to Astro. */

export type SchedulerMessage = {
  type: 'RESCHEDULE_REMINDER';
  at: string;
};

self.addEventListener('message', (event: MessageEvent<SchedulerMessage>) => {
  if (event.data?.type === 'RESCHEDULE_REMINDER') {
    // No-op stub: real scheduling requires 'periodic-sync' events which are
    // gated behind a permission/API we cannot request silently. Intentionally
    // left as a documented extension point.
    event.source?.postMessage({ type: 'ACK' });
  }
});

export {};
