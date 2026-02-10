'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

import { cn } from '@/shared/utils';
import { Button } from '../button';
import styles from './style.module.scss';

const CarouselContext = React.createContext(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error('useCarousel must be used within a <Carousel />');
  }

  return context;
}

function Carousel({
  orientation = 'horizontal',
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === 'horizontal' ? 'x' : 'y',
    },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const onSelect = React.useCallback((api) => {
    if (!api) return;
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const handleKeyDown = React.useCallback(
    (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext],
  );

  React.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);

  React.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on('reInit', onSelect);
    api.on('select', onSelect);

    return () => {
      api?.off('select', onSelect);
    };
  }, [api, onSelect]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation: orientation || (opts?.axis === 'y' ? 'vertical' : 'horizontal'),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn(styles.carousel, className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({
  className,
  containerClassName,
  ...props
}) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div
      ref={carouselRef}
      className={cn(styles.contentContainer, containerClassName)}
      data-slot="carousel-content"
    >
      <div
        className={cn(
          styles.content,
          orientation === 'horizontal' ? styles.contentHorizontal : styles.contentVertical,
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CarouselItem({ className, ...props }) {
  const { orientation } = useCarousel();

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        styles.item,
        orientation === 'horizontal' ? styles.itemHorizontal : styles.itemVertical,
        className,
      )}
      {...props}
    />
  );
}

function CarouselPrevious({
  className,
  variant = 'secondary',
  size = 'icon',
  ...props
}) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  if (!canScrollPrev) return null;

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        styles.arrowButton,
        orientation === 'horizontal' ? styles.arrowPrevHorizontal : styles.arrowPrevVertical,
        className,
      )}
      onClick={scrollPrev}
      {...props}
    >
      {'<'}
      <span className={styles.srOnly}>Previous slide</span>
    </Button>
  );
}

function CarouselNext({
  className,
  variant = 'secondary',
  size = 'icon',
  ...props
}) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  if (!canScrollNext) return null;

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        styles.arrowButton,
        orientation === 'horizontal' ? styles.arrowNextHorizontal : styles.arrowNextVertical,
        className,
      )}
      onClick={scrollNext}
      {...props}
    >
      {'>'}
      <span className={styles.srOnly}>Next slide</span>
    </Button>
  );
}

function CarouselDots({
  count,
  activeIndex,
  className,
  componentProps,
  ...props
}) {
  const { api } = useCarousel();
  const [selectedIndex, setSelectedIndex] = React.useState(activeIndex || 0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    api.on('select', onSelect);

    // Initial setting
    setSelectedIndex(api.selectedScrollSnap());

    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  const handleDotClick = React.useCallback(
    (index) => {
      api?.scrollTo(index);
    },
    [api],
  );

  return (
    <div
      className={cn(styles.dots, className)}
      data-slot="carousel-dots"
      {...props}
    >
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          {...componentProps?.dot}
          className={cn(
            styles.dot,
            selectedIndex === index ? styles.dotActive : '',
            componentProps?.activeDotClassName,
            componentProps?.dot?.className,
          )}
          onClick={(event) => {
            componentProps?.dot?.onClick?.(event);
            handleDotClick(index);
          }}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={selectedIndex === index}
          type="button"
        />
      ))}
    </div>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
};