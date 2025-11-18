import { getVersionInfo } from '@/lib/version';

/**
 * VersionLabel Component
 *
 * Displays the application version and environment in a subtle label
 * at the bottom right corner of the viewport.
 */
export function VersionLabel() {
  const { fullVersion } = getVersionInfo();

  return (
    <div
      className="fixed bottom-2 right-2 text-[10px] text-neutral-400 dark:text-neutral-600 font-mono pointer-events-none select-none z-50"
      aria-label={`Application version: ${fullVersion}`}
    >
      {fullVersion}
    </div>
  );
}
