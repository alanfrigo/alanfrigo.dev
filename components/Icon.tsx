export function Icon({ path }: { path: string }) {
  return (
    <svg
      className="od-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function Arrow() {
  return <Icon path="M5 19L19 5M6 5H19V18" />;
}

export function Down() {
  return <Icon path="M12 3V21M5 14L12 21L19 14" />;
}
