import * as React from 'react';
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from '../carousel.jsx/index.jsx';
import { cn } from '@/shared/utils/index.js';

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
        noGutter
          ? 'w-screen rounded-[6px] md:rounded-[12px]'
          : 'rounded-[6px] md:rounded-[12px]',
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
          noGutter
            ? 'rounded-[6px] !pl-[4vw] md:rounded-[12px]'
            : 'rounded-[6px] md:rounded-[12px]',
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
          'hidden size-11 md:flex',
          position === 'inside' ? 'right-2' : '-right-4',
          variant === 'elevated' &&
            'text-foreground/80 hover:text-foreground bg-white/80 shadow-lg transition-all duration-200 hover:bg-white hover:shadow-xl',
          variant === 'grouped' &&
            'transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 md:disabled:opacity-0',
          componentsProps?.nextArrow?.className,
        )}
      />
      <CarouselPrevious
        {...componentsProps?.prevArrow}
        className={cn(
          'hidden size-11 md:flex',
          position === 'inside' ? 'left-2' : '-left-4',
          variant === 'elevated' &&
            'text-foreground/80 hover:text-foreground bg-white/80 shadow-lg transition-all duration-200 hover:bg-white hover:shadow-xl',
          variant === 'grouped' &&
            'transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 md:disabled:opacity-0',
          componentsProps?.prevArrow?.className,
        )}
      />
      {!hideDots && showDots(componentsProps?.item?.className, data.length) && (
        <CarouselDots
          componentProps={{
            dot: {
              className: cn(
                'w-2.5 h-[7px] bg-white border border-black/20 cursor-pointer',
                componentsProps?.dots?.dotClassName,
              ),
            },
            activeDotClassName: cn(
              'bg-primary !w-8 scale-100',
              componentsProps?.dots?.activeDotClassName,
            ),
          }}
          count={data.length}
          className={cn(
            'absolute right-0 bottom-1 left-0 py-2',
            componentsProps?.dots?.dotContainerClassName,
          )}
        />
      )}
    </Carousel>
  );
}

export default CommonCarousel;