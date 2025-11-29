/**
 * A reusable carousel component built on top of shadcn/ui Carousel.
 * Provides a simple wrapper around the default Carousel component.
 *
 * @example
 * ```tsx
 * <BaseCarousel
 *   items={[
 *     { id: '1', content: <div>Slide 1</div> },
 *     { id: '2', content: <div>Slide 2</div> }
 *   ]}
 * />
 * ```
 */
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

interface BaseCarouselProps {
  /** Array of items to display in the carousel */
  items: {
    /** Unique identifier for the item */
    id: string;
    /** React node to render as the carousel item content */
    content: React.ReactNode;
  }[];
  /** Whether to show the navigation arrows */
  showNavigation?: boolean;
  /** Additional CSS classes for the carousel container */
  className?: string;
  /** Additional CSS classes for individual carousel items */
  itemClassName?: string;
}

export function BaseCarousel({
  items,
  showNavigation = true,
  className = "",
  itemClassName = "",
}: BaseCarouselProps) {
  return (
    <Carousel className={cn("w-full", className)}>
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item.id} className={itemClassName}>
            {item.content}
          </CarouselItem>
        ))}
      </CarouselContent>
      {showNavigation && (
        <>
          <CarouselPrevious />
          <CarouselNext />
        </>
      )}
    </Carousel>
  );
}
