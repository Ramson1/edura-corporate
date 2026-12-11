import Image from "next/image";

export default function BrowserFrame({
  src,
  alt,
  url = "admin.edura.online",
  width = 1440,
  height = 900,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 50vw",
  className = "",
}) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-body">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
        />
      </div>
    </div>
  );
}
