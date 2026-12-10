import type { MediaImage } from '../../data/types';
import { cn } from '../../lib/cn';

type ProductImageProps = {
  image: MediaImage;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

export function ProductImage({
  image,
  sizes = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw',
  priority = false,
  className,
  imgClassName,
}: ProductImageProps) {
  return (
    <div className={cn('overflow-hidden bg-paper-2', className)}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </div>
  );
}
