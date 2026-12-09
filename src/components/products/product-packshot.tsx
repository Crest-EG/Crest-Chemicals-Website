import Image from "next/image";

type Props = {
  src: string;
  name: string;
  sizes?: string;
  priority?: boolean;
};

export function ProductPackshot({
  src,
  name,
  sizes = "(max-width: 680px) 48vw, 260px",
  priority = false,
}: Props) {
  return (
    <div className="product-packshot">
      <Image
        src={src}
        alt={name}
        width={320}
        height={400}
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
}
