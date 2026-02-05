import React, { useEffect, useMemo, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import styles from './style.module.scss'
import { CloseEyeIcon, OpenEyeIcon } from "@/assets/reactIcons";

const Input = ({
  name,
  label,
  type = "text",
  placeholder = "",
  helperText,
  errorText: errorManual,
  disabled = false,
  options, // If provided, render select/dropdown
  multiSelect = false,
  activeDropdown,
  setActiveDropdown,
  // New generic modal configuration
  modalConfig = null, // { component: Component }
  onModalConfirm, // Generic callback for modal confirmations
  optionDisplay = null, // { render: (opt) => JSX } - custom option rendering
  ...props
}) => {
  const methods = useFormContext();
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedValue, setSelectedValue] = useState(null);
  const [modalData, setModalData] = useState({}); // Store data from modals (images, custom data, etc.)
  const dropdownOpen = activeDropdown === name;
  const wrapperRef = useRef(null);
  
  const handleDropdownToggle = (e) => {
  e.stopPropagation();
  if (dropdownOpen) {
    setActiveDropdown(null);
  } else {
    setActiveDropdown(name);
  }
};

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        handleDropdownToggle(null)
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);
  if (!methods) {
    return (
      <div className={styles.resTextfield}>
        {label && <label htmlFor={name}>{label}</label>}

        <div className={styles.inputWrapper}>
          {options && options.length > 0 ? (
            // Render select if options are provided
            <select
              id={name}
              disabled={disabled}
              className={`${errorManual ? styles.inputError : ''} ${disabled ? styles.disabledInput : ''}`}
              {...props}
            >
              <option value="">{placeholder || "Select..."}</option>
              {(options ?? []).map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={name}
              disabled={disabled}
              type={type === "password" && showPassword ? "text" : type}
              placeholder={placeholder}
              className={`${errorManual ? styles.inputError : ''} ${disabled ? styles.disabledInput : ''}`}
              {...props}
            />
          )}

          {/* Toggle Button */}
          {type === "password" && (
            <span
              className={styles.eyeIcon}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <CloseEyeIcon size={20} /> : <OpenEyeIcon size={20} />}
            </span>
          )}
        </div>

        <p
          className={`${styles.helperText} ${errorManual ? styles.errorText : ""
            }`}
        >
          {errorManual ? errorManual.message : helperText}
        </p>
      </div>
    );
  }

  const { control, watch } = methods;

  const allValues = watch();

  // 👇 resolve options safely
  const resolvedOptions = useMemo(() => {
    if (typeof options === "function") {
      // Pass entire form values for maximum flexibility
      return options(allValues) || [];
    }
    if (Array.isArray(options)) return options;
    return [];
  }, [options, allValues]);

  // Extract string labels from options for multiselect
  const optionLabels = useMemo(() => {
    return resolvedOptions.map((opt) => (typeof opt === 'string' ? opt : opt.color));
  }, [resolvedOptions]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const [tagInputValue, setTagInputValue] = useState('');

        const handleSelect = (option) => {
          // Extract label if option is object
          const optionLabel = typeof option === 'string' ? option : option.color;
          
          // If this field has a modal config, open modal first
          if (modalConfig) {
            setSelectedValue(optionLabel);
            setShowModal(true);
          } else if (multiSelect && !field.value.includes(optionLabel)) {
            field.onChange([...field.value, optionLabel]);
          } else if (!multiSelect) {
            field.onChange(optionLabel);
          }
        };

        const handleModalConfirm = (value, data) => {
          // value is the option label, data is returned from modal (images, custom data, etc.)
          
          if (multiSelect) {
            if (!field.value.includes(value)) {
              field.onChange([...field.value, value]);
            }
          } else {
            field.onChange(value);
          }
          
          // Store modal data
          setModalData({
            ...modalData,
            [value]: data,
          });
          
          // Call parent callback if provided
          if (onModalConfirm) {
            onModalConfirm(value, data, name);
          }
          
          setShowModal(false);
          setSelectedValue(null);
        };

        const handleRemove = (option) => {
          field.onChange(field.value.filter((val) => val !== option));
          // Remove associated modal data
          const newModalData = { ...modalData };
          delete newModalData[option];
          setModalData(newModalData);
        };

        const handleAddTag = (e) => {
          if (e.key === 'Enter' || e.type === 'click') {
            e.preventDefault();

            // Trim whitespace
            const trimmedValue = tagInputValue.trim();

            // Validate
            if (!trimmedValue) {
              return;
            }

            // Check for duplicates
            if (field.value.includes(trimmedValue)) {
              setTagInputValue('');
              return;
            }

            // Add tag
            field.onChange([...field.value, trimmedValue]);
            setTagInputValue('');
          }
        };
        
        return (
          <div className={styles.resTextfield}>
            {label && <label htmlFor={name}>{label}</label>}

            <div className={styles.inputWrapper}>
              {type === 'tags' ? (
                // Tags Input
                <div className={styles.tagsContainer}>
                  {/* Tags Display */}
                  {field.value.length > 0 && <div className={styles.tagsList}>
                    {field.value.map((tag, index) => (
                      <span key={index} className={styles.tag}>
                        {tag}
                        <button
                          type="button"
                          className={styles.removeTag}
                          onClick={() => handleRemove(tag)}
                          title="Remove tag"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>}

                  {/* Input Field with Select Button */}
                  <div className={styles.inputWithButton}>
                    <input
                      id={name}
                      type="text"
                      placeholder={field.value.length === 0 ? placeholder : ''}
                      value={tagInputValue}
                      onChange={(e) => setTagInputValue(e.target.value)}
                      onKeyPress={handleAddTag}
                      className={`${styles.input} ${error ? styles.inputError : ''}`}
                    />
                    {tagInputValue.trim() && (
                      <button
                        type="button"
                        className={styles.selectTag}
                        onClick={() => {
                          // Same logic as handleAddTag, but for button click
                          const trimmedValue = tagInputValue.trim();
                          if (!trimmedValue) return;
                          if (field.value.includes(trimmedValue)) {
                            setTagInputValue('');
                            return;
                          }
                          field.onChange([...field.value, trimmedValue]);
                          setTagInputValue('');
                        }}
                        title="Add tag"
                      >
                        Add
                      </button>
                    )}
                  </div>
                </div>
              ) : options && options.length > 0 ? (
                // Render select if options are provided
                multiSelect ?
                  (
                    <>
                      <div 
                        className={`${styles.multiSelectWrapper} ${disabled ? styles.disabledInput : ''}`}
                        onClick={!disabled ? handleDropdownToggle : undefined}
                        style={disabled ? { cursor: 'not-allowed', pointerEvents: 'none', opacity: 0.7 } : {}}
                      >
                        <div className={styles.selectedItems}>
                          {field.value.map((val) => (
                            <span className={styles.tag} key={val}>
                              {val}
                              {modalConfig && modalData[val] && (
                                <span className={styles.tagBadge} title={`Modal data saved`}>
                                  ✓
                                </span>
                              )}
                              <span 
                                className={styles.removeTag} 
                                onClick={(e) => { 
                                  if (!disabled) {
                                    e.stopPropagation(); 
                                    handleRemove(val);
                                  }
                                }}
                              >×</span>
                            </span>
                          ))}
                          
                          <input
                            type="text"
                            placeholder={field.value.length === 0 ? placeholder : ""}
                            readOnly
                          />

                        </div>
                        {dropdownOpen && !disabled && (
                          <div className={styles.dropdown}>
                            {resolvedOptions
                              .filter((opt) => {
                                const optLabel = typeof opt === 'string' ? opt : opt.color;
                                return !field.value.includes(optLabel);
                              })
                              .map((opt) => {
                                const optLabel = typeof opt === 'string' ? opt : opt.color;
                                
                                return (
                                  <div 
                                    key={optLabel} 
                                    className={styles.dropdownItem} 
                                    onClick={() => handleSelect(opt)}
                                  >
                                    {optionDisplay && optionDisplay.render ? (
                                      optionDisplay.render(opt)
                                    ) : (
                                      optLabel
                                    )}
                                  </div>
                                );
                              })}
                            {resolvedOptions.filter((opt) => {
                              const optLabel = typeof opt === 'string' ? opt : opt.color;
                              return !field.value.includes(optLabel);
                            }).length === 0 && (
                              <div className={styles.dropdownItemDisabled}>No more options</div>
                            )}
                          </div>
                        )}
                      </div>
                      
                      {/* Generic Modal Rendering */}
                      {modalConfig && modalConfig.component && (
                        React.cloneElement(modalConfig.component, {
                          isOpen: showModal,
                          value: selectedValue,
                          onClose: () => {
                            setShowModal(false);
                            setSelectedValue(null);
                          },
                          onConfirm: handleModalConfirm,
                        })
                      )}
                    </>
                  )
                  :
                  (<select
                    id={name}
                    disabled={disabled}
                    value={Array.isArray(field.value) ? '' : (field.value || '')}
                    onChange={(e) => handleSelect(e.target.value)}
                    onBlur={field.onBlur}
                    name={field.name}
                    className={`${error ? styles.inputError : ''} ${disabled ? styles.disabledInput : ''}`}
                    {...props}
                  >
                    <option value="">{placeholder || "Select..."}</option>
                    {(resolvedOptions ?? []).map((opt) => {
                      const optLabel = typeof opt === 'string' ? opt : opt.color;
                      return (
                        <option key={optLabel} value={optLabel}>
                          {optLabel}
                        </option>
                      );
                    })}
                  </select>)

              ) : (
                <input
                  id={name}
                  disabled={disabled}
                  value={field.value || ''}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  name={field.name}
                  type={type === "password" && showPassword ? "text" : type}
                  placeholder={placeholder}
                  className={`${error ? styles.inputError : ''} ${disabled ? styles.disabledInput : ''}`}
                  {...props}
                />
              )}

              {/* Toggle Button */}
              {type === "password" && (
                <span
                  className={styles.eyeIcon}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <CloseEyeIcon size={20} /> : <OpenEyeIcon size={20} />}
                </span>
              )}
            </div>

            <p
              className={`${styles.helperText} ${error ? styles.errorText : ""
                }`}
            >
              {error ? error.message : helperText}
            </p>
          </div>
        )
      }}
    />
  );
};


export default Input;
