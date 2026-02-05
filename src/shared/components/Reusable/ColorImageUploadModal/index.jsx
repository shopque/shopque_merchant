'use client';
import React, { useState } from 'react';
import Toaster from '@/shared/handlers/Custom/Toaster';
import styles from './style.module.scss';

export default function ColorImageUploadModal({
  isOpen,
  value, // Selected color value (was 'color' before)
  onClose,
  onConfirm,
}) {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const MIN_IMAGES = 6;

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    if (images.length + files.length > 10) {
      Toaster({ type: 'error', text: 'Maximum 10 images allowed per color' });
      return;
    }

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      url: null,
    }));

    setImages([...images, ...newImages]);
  };

  const handleRemoveImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
  };

  const handleConfirm = async () => {
    if (images.length < MIN_IMAGES) {
      Toaster({
        type: 'error',
        text: `Please upload at least ${MIN_IMAGES} images for this color`,
      });
      return;
    }

    setIsLoading(true);

    try {
      // Upload images to backend
    //   const uploadedImageUrls = await Promise.all(
    //     images.map(async (img) => {
    //       if (img.url) {
    //         // Already uploaded
    //         return img.url;
    //       }

    //       // Upload new image
    //       const formData = new FormData();
    //       formData.append('file', img.file);
    //       formData.append('value', value);

    //       const response = await fetch('/api/upload/image', {
    //         method: 'POST',
    //         body: formData,
    //       });

    //       if (!response.ok) {
    //         throw new Error('Image upload failed');
    //       }

    //       const data = await response.json();
    //       return data.url; // Assumes backend returns { url: '...' }
    //     })
    //   );

      const uploadedImageUrls = [
      "https://gratisography.com/wp-content/uploads/2024/10/gratisography-cool-cat-800x525.jpg",
      "https://gratisography.com/wp-content/uploads/2024/11/gratisography-cool-sphere-800x525.jpg",
      "https://gratisography.com/wp-content/uploads/2024/10/gratisography-cool-cat-800x525.jpg",
      "https://gratisography.com/wp-content/uploads/2024/11/gratisography-leg-warmers-800x525.jpg",
      "https://gratisography.com/wp-content/uploads/2024/10/gratisography-fast-feather-800x525.jpg",
      "https://gratisography.com/wp-content/uploads/2024/10/gratisography-halloween-cat-800x525.jpg"
    ].slice(0, images.length);
      Toaster({
        type: 'success',
        text: `${uploadedImageUrls.length} images uploaded successfully for ${value}`,
      });

      onConfirm(value, uploadedImageUrls);
      setImages([]);
      onClose();
    } catch (error) {
      Toaster({ type: 'error', text: error.message || 'Image upload failed' });
      console.error('Upload error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Upload Images for {value}</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div className={styles.modalBody}>
          <p className={styles.requirement}>
            Minimum <strong>{MIN_IMAGES}</strong> images required (Maximum 10)
          </p>

          {/* Upload Area */}
          <label className={styles.uploadArea}>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              disabled={images.length >= 10 || isLoading}
              className={styles.fileInput}
            />
            <div className={styles.uploadPlaceholder}>
              <p>📸 Click to upload images or drag & drop</p>
              <p className={styles.uploadHint}>
                PNG, JPG, GIF up to 10MB each
              </p>
            </div>
          </label>

          {/* Image Preview Grid */}
          {images.length > 0 && (
            <div className={styles.previewGrid}>
              {images.map((img, index) => (
                <div key={index} className={styles.previewItem}>
                  <img src={img.preview} alt={`preview-${index}`} />
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => handleRemoveImage(index)}
                    disabled={isLoading}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Image Count */}
          <p className={styles.imageCount}>
            {images.length}/{MIN_IMAGES} images uploaded
            {images.length >= MIN_IMAGES && (
              <span className={styles.checkmark}> ✓</span>
            )}
          </p>
        </div>

        <div className={styles.modalFooter}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`${styles.confirmBtn} ${
              images.length < MIN_IMAGES ? styles.disabled : ''
            }`}
            onClick={handleConfirm}
            disabled={images.length < MIN_IMAGES || isLoading}
          >
            {isLoading ? 'Uploading...' : 'Confirm & Add Color'}
          </button>
        </div>
      </div>
    </div>
  );
}
