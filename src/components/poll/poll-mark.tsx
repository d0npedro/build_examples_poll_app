export function PollMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="5" width="18" height="3.2" rx="1.4" fill="currentColor" />
      <rect
        x="3"
        y="10.4"
        width="12.5"
        height="3.2"
        rx="1.4"
        fill="currentColor"
        opacity="0.7"
      />
      <rect
        x="3"
        y="15.8"
        width="8"
        height="3.2"
        rx="1.4"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
}
