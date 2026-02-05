'use client';
import React, { useMemo, useState, useRef, useEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import styles from './style.module.scss';
import { CloseEyeIcon, OpenEyeIcon } from "@/assets/reactIcons";

const Input = ({
  name,
  label,
  type = "text",
  placeholder = "",
  helperText,
  errorText: errorManual,
  options,
  multiSelect = false,
  ...props
}) => {
  const methods = useFormContext();
  const [showPassword, setShowPassword] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!methods) return null;

  const { control, watch } = methods;
  const allValues = watch();

  const resolvedOptions = useMemo(() => {
    if (typeof options === "function") return options(allValues) || [];
    if (Array.isArray(options)) return options;
    return [];
  }, [options, allValues]);

  if (!multiSelect) {
    // Default single input
    return (
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <div className={styles.resTextfield}>
            {label && <label htmlFor={name}>{label}</label>}
            <div className={styles.inputWrapper}>
              <input
                id={name}
                {...field}
                type={type === "password" && showPassword ? "text" : type}
                placeholder={placeholder}
                className={error ? styles.inputError : ""}
                {...props}
              />
              {type === "password" && (
                <span
                  className={styles.eyeIcon}
                  onClick={() => setShowPassword(prev => !prev)}
                >
                  {showPassword ? <CloseEyeIcon size={20} /> : <OpenEyeIcon size={20} />}
                </span>
              )}
            </div>
            <p className={`${styles.helperText} ${error ? styles.errorText : ""}`}>
              {error ? error.message : helperText}
            </p>
          </div>
        )}
      />
    );
  }

  // Multi-select input
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const handleSelect = (option) => {
          if (!field.value.includes(option)) {
            field.onChange([...field.value, option]);
          }
        };

        const handleRemove = (option) => {
          field.onChange(field.value.filter((val) => val !== option));
        };

        return (
          <div className={styles.resTextfield} ref={wrapperRef}>
            {label && <label htmlFor={name}>{label}</label>}
            <div
              className={`${styles.multiSelectWrapper} ${error ? styles.inputError : ""}`}
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <div className={styles.selectedItems}>
                {field.value.map((val) => (
                  <span className={styles.tag} key={val}>
                    {val}
                    <span className={styles.removeTag} onClick={(e) => { e.stopPropagation(); handleRemove(val); }}>×</span>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder={field.value.length === 0 ? placeholder : ""}
                  readOnly
                  className={styles.multiInput}
                />
              </div>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  {resolvedOptions
                    .filter((opt) => !field.value.includes(opt))
                    .map((opt) => (
                      <div key={opt} className={styles.dropdownItem} onClick={() => handleSelect(opt)}>
                        {opt}
                      </div>
                    ))}
                  {resolvedOptions.filter((opt) => !field.value.includes(opt)).length === 0 && (
                    <div className={styles.dropdownItemDisabled}>No more options</div>
                  )}
                </div>
              )}
            </div>
            <p className={`${styles.helperText} ${error ? styles.errorText : ""}`}>
              {error ? error.message : helperText}
            </p>
          </div>
        );
      }}
    />
  );
};

export default Input;
