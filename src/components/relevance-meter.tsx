export function RelevanceMeter({ score }: { score: number }) {
  const width = Math.max(0, Math.min(100, score));
  return (
    <p className="relevance" aria-label={`Релевантность ${score} из 100`}>
      <span className="relevance-track" aria-hidden="true">
        <span className="relevance-fill" style={{ width: `${width}%` }} />
      </span>
      <span className="relevance-value">{score}</span>
    </p>
  );
}
