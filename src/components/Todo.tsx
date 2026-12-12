/** Deliberately visible so unconfirmed facts can't ship unnoticed. */
export function Todo({ children }: { children: string }) {
  return <span data-todo className="inline-block rounded border border-dashed border-bronze bg-gold/25 px-2 py-0.5 text-xs text-maroon">TODO: {children}</span>;
}
