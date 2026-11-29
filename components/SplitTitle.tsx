export default function SplitTitle({
  first,
  second,
}: {
  first: string;
  second: string;
}) {
  return (
    <div>
      <h1 className="name-clock__line name-clock__line--first">
        <span className="sr-only">{`${first} ${second}`.trim()}</span>
        <span aria-hidden="true">
          {first.split("").map((ch, i) => (
            <span key={i} className="char" style={{ ["--char-index" as string]: i }}>
              {ch}
            </span>
          ))}
        </span>
      </h1>
      {second ? (
        <div className="name-clock__line name-clock__line--second" aria-hidden="true">
          {second.split("").map((ch, i) => (
            <span key={i} className="char" style={{ ["--char-index" as string]: first.length + 1 + i }}>
              {ch}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}