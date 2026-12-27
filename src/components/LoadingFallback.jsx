export default function LoadingFallback({ label = 'Loading', fullScreen = false }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 bg-obsidian ${
        fullScreen ? 'fixed inset-0 z-[70]' : 'h-full w-full min-h-[200px]'
      }`}
    >
      <span aria-hidden="true" className="velmara-spinner h-7 w-7" />
      <span className="text-[0.6rem] uppercase tracking-[0.38em] text-bone-dim">
        {label}
      </span>
    </div>
  );
}
