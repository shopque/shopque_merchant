'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss'; // SCSS module (optional, see notes below)
import useWindowSize from '@/shared/hooks/windowSize';

const imagePositions1200 = {
  main: { top: 0, left: 130, width: 380, height: 500, zIndex: 10 },
  left1: { top: 0, left: 0, width: 120, height: 160, zIndex: 5 },
  left2: { top: 170, left: 0, width: 120, height: 160, zIndex: 5 },
  left3: { top: 340, left: 0, width: 120, height: 160, zIndex: 5 },
  bottom1: { top: 510, left: 130, width: 120, height: 160, zIndex: 5 },
  bottom2: { top: 510, left: 260, width: 120, height: 160, zIndex: 5 },
  bottom3: { top: 510, left: 390, width: 120, height: 160, zIndex: 5 },
};

const imagePositions1000 = {
  main: { top: 0, left: 110, width: 320, height: 410, zIndex: 10 },
  left1: { top: 0, left: 0, width: 100, height: 130, zIndex: 5 },
  left2: { top: 140, left: 0, width: 100, height: 130, zIndex: 5 },
  left3: { top: 280, left: 0, width: 100, height: 130, zIndex: 5 },
  bottom1: { top: 420, left: 110, width: 100, height: 130, zIndex: 5 },
  bottom2: { top: 420, left: 220, width: 100, height: 130, zIndex: 5 },
  bottom3: { top: 420, left: 330, width: 100, height: 130, zIndex: 5 },
};

const positions = ['main', 'left1', 'left2', 'left3', 'bottom1', 'bottom2', 'bottom3'];

function ImageGallery({ images }) {
  const [windowSize] = useWindowSize();
  const [indexToPosition, setIndexToPosition] = useState(
    images.map((_, i) => positions[i])
  );

  const mainIndex = indexToPosition.findIndex((pos) => pos === 'main');

  const handleClick = (clickedIndex) => {
    if (clickedIndex === mainIndex) return;

    const newPositions = [...indexToPosition];
    const clickedPos = newPositions[clickedIndex];
    newPositions[clickedIndex] = 'main';
    newPositions[mainIndex] = clickedPos;

    setIndexToPosition(newPositions);
  };

  useEffect(() => {
    setIndexToPosition(images.map((_, i) => positions[i]))
  }, [images])

  //---------- styling functions ----------
  const responsiveSizes = (positionKey) => {
    if (windowSize > 1200) {
      return imagePositions1200[positionKey]
    } else if (windowSize > 1000) {
      return imagePositions1000[positionKey]
    } else if (windowSize > 100) {
      return imagePositions1000[positionKey]
    }
  }
  const responsiveConatinerSize = () => {
    if (windowSize > 1200) {
      return 'w-[510px] h-[670px]'
    } else if (windowSize > 1000) {
      return 'w-[430px] h-[550px]'
    } else if (windowSize > 100) {
      return 'w-[430px] h-[550px]'
    }
  }

  return (
    <div className={`${styles.galleryContainer} ${responsiveConatinerSize()}`}>
      {images.map((src, i) => {
        const positionKey = indexToPosition[i];
        const style = responsiveSizes(positionKey);
        if (!style) return null;

        return (
          <div
            key={`${src}-${i}`}
            className={`${styles.imageWrapper} ${positionKey == 'main' ? 'rounded-[4px]' : 'rounded-[2px]'}`}
            style={{
              top: style.top,
              left: style.left,
              width: style.width,
              height: style.height,
              zIndex: style.zIndex,
            }}
            onClick={() => handleClick(i)}
          >
            <Image
              src={src}
              alt={`img-${i}`}
              fill
              style={{ objectFit: 'cover' }}
              className={i === mainIndex ? styles.mainImage : ''}
              unoptimized
              priority
            />
          </div>
        );
      })}
    </div>
  );
}

export default ImageGallery;
