'use client';
import React, { useState } from 'react';
import styles from './style.module.scss';

export default function SizeStockModal({
  isOpen,
  value, // Selected size value (e.g., "M", "L")
  onClose,
  onConfirm,
}) {
  const [stock, setStock] = useState('');

  const handleConfirm = () => {
    if (!stock || stock === '' || parseInt(stock) <= 0) {
      alert('Please enter a valid stock quantity');
      return;
    }

    // Pass the size and stock data in the expected format
    onConfirm(value, {
      size: value,
      stock: parseInt(stock),
    });

    setStock('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Enter Stock for Size {value}</h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.formGroup}>
            <label htmlFor="stock">Stock Quantity</label>
            <input
              id="stock"
              type="number"
              min="1"
              placeholder="Enter stock quantity"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button
            type="button"
            className={styles.cancelBtn}
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`${styles.confirmBtn} ${
              !stock || parseInt(stock) <= 0 ? styles.disabled : ''
            }`}
            onClick={handleConfirm}
            disabled={!stock || parseInt(stock) <= 0}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
