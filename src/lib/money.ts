// Funcție simplă care formatează valoarea în cenți ca bani (lei/euro/$)
export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}
