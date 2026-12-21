/** Croix de pharmacie (croix grecque), à utiliser comme icône. Couleur : currentColor. */
export function CrossMark({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...rest}>
      <path d="M8.5 2.6c0-.6.5-1.1 1.1-1.1h4.8c.6 0 1.1.5 1.1 1.1v5.9h5.9c.6 0 1.1.5 1.1 1.1v4.8c0 .6-.5 1.1-1.1 1.1h-5.9v5.9c0 .6-.5 1.1-1.1 1.1H9.6c-.6 0-1.1-.5-1.1-1.1v-5.9H2.6c-.6 0-1.1-.5-1.1-1.1V9.6c0-.6.5-1.1 1.1-1.1h5.9V2.6z" />
    </svg>
  );
}
