export default function SectionHeading({
  kicker,
  title,
  body,
  align = "left",
  light = false,
  className = "",
}) {
  const classes = [
    "section-head",
    align === "center" ? "section-head--center" : "",
    light ? "section-head--light" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {kicker ? <span className="eyebrow">{kicker}</span> : null}
      <h2>{title}</h2>
      {body ? <p>{body}</p> : null}
    </div>
  );
}
