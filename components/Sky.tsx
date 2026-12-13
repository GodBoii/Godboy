export function Sky({ dusk = false }: { dusk?: boolean }) {
  return (
    <div className="weather" aria-hidden="true">
      <i /><i /><i /><i />
      {!dusk && <><i /><i /></>}
      <div className="flock">
        {[1, 2, 3, 4, 5].map(id => (
          <svg key={id} viewBox="0 0 44 28">
            <path d="M20 14Q23 11 24 14L22 19Z" />
            <path className="wings" d="M22 17C16 10 9 8 0 8Q12 5 22 13Q32 4 44 8Q30 9 22 17Z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
