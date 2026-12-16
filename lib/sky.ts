// Shared with the pre-paint script in RootLayout. Keep this self-contained.
export function localPeriod(date: Date) {
  const hour = date.getHours();
  const sky = hour < 6 || hour >= 18 ? "Night" : hour < 12 ? "Day" : "Afternoon";
  const end = new Date(date);
  end.setHours(hour < 6 ? 6 : hour < 12 ? 12 : hour < 18 ? 18 : 30, 0, 0, 0);
  return { sky, until: end.getTime() };
}
