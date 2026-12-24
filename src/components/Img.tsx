import { imageSet, type ImageName } from "../data/images";

type Props = {
  name: ImageName;
  alt: string;
  /** Rendered width for the browser, such as "(min-width: 1024px) 424px, 100vw" */
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function Img({ name, alt, sizes, className, priority }: Props) {
  const { src, srcSet, width, height } = imageSet(name);
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

/** Photo in a clipped 4px frame that drifts with the scroll. Size and shape come from `className`. */
export function Photo({ speed = 0.94, className = "", position = "object-center", ...img }: Props & { speed?: number; position?: string }) {
  return (
    <div data-parallax-img={speed} className={`relative overflow-hidden rounded-card bg-mist ${className}`}>
      <Img {...img} className={`absolute inset-0 size-full object-cover ${position}`} />
    </div>
  );
}
