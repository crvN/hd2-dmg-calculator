import type { PartImageModel } from "../logic/targets";
import styles from "./PartImages.module.css";

type PartImagesProps = {
  images: PartImageModel[];
};

export function PartImages({ images }: PartImagesProps) {
  if (images.length === 0) return null;

  return (
    <div className={styles.images}>
      {images.map((image) => (
        <figure key={image.src} className={styles.image}>
          <img
            src={image.src}
            srcSet={image.srcSet}
            alt={image.alt}
            loading="lazy"
          />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
