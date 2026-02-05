'use client'
import useOnMouseAndScroll from '@/shared/hooks/useOnMouseAndScroll';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import style from './style.module.scss';

function MyImage({ src, alt, placeholderImage, errorImage, loadOnScroll, quality = 70, height, width, className, ...rest }) {
    const [url, setUrl] = useState(src);
    const {isLoaded} = useOnMouseAndScroll();
    
    useEffect(() => {
        setUrl(src);
    }, [src]);

    function getUrl() {
        if (loadOnScroll) {
            return isLoaded ? url : placeholderImage || errorImage || '/assets/logos/logo.png' ;
        } else {
            return url || errorImage || '/assets/logos/logo.png';
        }
    }
    return (
        <Image
            src={getUrl()}
            alt={alt}
            height={height}
            width={width}
            unoptimized={true}
            quality={quality}
            onError={(e) => {setUrl(errorImage)}}
            className={`${style.image_container} ${className}`}
            {...rest}
        />
    );
}

MyImage.PropTypes = {
    src: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
    placeholderImage: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    errorImage: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    quality: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    alt: PropTypes.string.isRequired,
    loadOnScroll: PropTypes.bool,
    className: PropTypes.string
};

export default MyImage;