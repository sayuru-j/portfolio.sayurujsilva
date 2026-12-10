export function ProductView({ embed, label }: { embed: string; label: string }) {
  return (
    <figure className="live-desk">
      <div className="screen-frame live-frame">
        <iframe src={embed} title={label} />
      </div>
    </figure>
  );
}
