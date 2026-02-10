import * as React from 'react';
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from '../carousel.jsx/index.jsx';
import { cn } from '@/shared/utils/index.js';
import styles from './style.module.scss';

function getBasisFraction(basisClass) {
  if (!basisClass) return 1; // default full width (1/1)

  // match like "basis-1/2" or "md:basis-1/3"
  const fractionMatch = basisClass.match(/basis-(\d)\/(\d)/);
  if (fractionMatch) {
    const [, num, denom] = fractionMatch;
    return parseInt(num) / parseInt(denom);
  }

  // match like "basis-full"
  if (basisClass.includes('basis-full')) {
    return 1;
  }

  // match arbitrary percentage like "basis-[43%]" or "md:basis-[30%]"
  const percentMatch = basisClass.match(/basis-\[(\d+)%\]/);
  if (percentMatch) {
    return parseInt(percentMatch[1]) / 100;
  }

  return 1; // fallback
}

function showDots(className, itemCount) {
  const allClasses = className?.split(' ') ?? [];
  const basisClass = allClasses.find((cls) => cls.includes('basis-'));
  const fraction = getBasisFraction(basisClass);
  const itemsPerRow = Math.floor(1 / fraction); // how many fit in one row

  return itemCount > itemsPerRow;
}

function CommonCarousel({
  data,
  renderImage,
  hideDots,
  position = 'inside',
  variant = 'default',
  noGutter = false, // if true, gutter gap will be removed to fit screen width generally used for mobile view
  componentsProps,
  ...props
}) {
  if (!data || data.length === 0) {
    return null;
  }
  return (
    <Carousel
      {...props}
      className={cn(
        styles.carouselBase,
        noGutter ? styles.carouselNoGutter : '',
        props.className,
      )} // noGutter as mobile width is [92vw]
      opts={{
        align: noGutter ? 'center' : 'start',
        loop: false, // Respect explicitly set loop value, default to false
        ...props.opts,
      }}
    >
      <CarouselContent
        {...componentsProps?.content}
        className={cn(
          styles.contentBase,
          noGutter ? styles.contentNoGutter : '',
          componentsProps?.content?.className,
        )}
      >
        {data && data.map((item, index) => (
          <CarouselItem
            key={`${item?.id}-${index}`}
            {...componentsProps?.item}
            className={componentsProps?.item?.className}
          >
            {renderImage(item, index)}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext
        {...componentsProps?.nextArrow}
        className={cn(
          styles.arrowBase,
          position === 'inside' ? styles.arrowInsideRight : styles.arrowOutsideRight,
          variant === 'elevated' ? styles.arrowElevated : '',
          variant === 'grouped' ? styles.arrowGrouped : '',
          componentsProps?.nextArrow?.className,
        )}
      />
      <CarouselPrevious
        {...componentsProps?.prevArrow}
        className={cn(
          styles.arrowBase,
          position === 'inside' ? styles.arrowInsideLeft : styles.arrowOutsideLeft,
          variant === 'elevated' ? styles.arrowElevated : '',
          variant === 'grouped' ? styles.arrowGrouped : '',
          componentsProps?.prevArrow?.className,
        )}
      />
      {!hideDots && showDots(componentsProps?.item?.className, data.length) && (
        <CarouselDots
          componentProps={{
            dot: {
              className: cn(
                styles.dot,
                componentsProps?.dots?.dotClassName,
              ),
            },
            activeDotClassName: cn(
              styles.dotActive,
              componentsProps?.dots?.activeDotClassName,
            ),
          }}
          count={data.length}
          className={cn(
            styles.dots,
            componentsProps?.dots?.dotContainerClassName,
          )}
        />
      )}
    </Carousel>
  );
}

export default CommonCarousel;