export function Monogram() {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" fill="none" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 11 11 3h14a12 12 0 0 1 3 23.6L38 37H26L12 20h13a4.5 4.5 0 0 0 0-9Z"
      />
      <path fill="#1547bc" d="m12 20 6.7 8.15L12 37H3Z" />
      <path className="fold" fill="var(--accent)" d="m3 17 9-6v18l-9 8Z" />
    </svg>
  );
}

export function Rocket({ mini = false }) {
  return (
    <>
      <path d="M382 33 521 7 441 65Z" fill={mini ? "#83bcff" : "url(#wing)"} />
      <path d="M441 65 521 7 434 98Z" fill="#17367e" />
      <path d="M434 98 453 59 521 7Z" fill="#5d91eb" />
      <path d="M449 61 521 7 487 107Z" fill={mini ? "#3476ef" : "url(#fold)"} />
      <path d="M383 33 521 7 449 61" stroke="white" strokeOpacity=".75" />
    </>
  );
}
