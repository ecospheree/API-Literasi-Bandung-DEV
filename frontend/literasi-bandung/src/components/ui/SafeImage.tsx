"use client";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function SafeImage({
  src,
  alt,
  className,
  style,
}: Props) {
  return (
    <img
      src={src && src.trim() !== "" ? src : "/images/placeholder.jpg"}
      alt={alt}
      className={className}
      style={style}
      onError={(e) => {
        e.currentTarget.src = "/images/placeholder.jpg";
      }}
    />
  );
}
