export default function Stars({ className = "" }: { className?: string }) {
  return (
    <span
      aria-label="Note 5 étoiles sur 5"
      className={`inline-flex items-center gap-1 text-or-champagne ${className}`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.61 5.29 5.84.85-4.22 4.12 1 5.82L10 14.83l-5.23 2.75 1-5.82L1.55 7.64l5.84-.85L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}
