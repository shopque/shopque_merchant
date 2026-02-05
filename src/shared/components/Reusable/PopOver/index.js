'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import style from './style.module.scss';

/**
 * 🔽 DropdownMenu Component Usage Guide:
 * 
 * 👉 `trigger`: A function that returns the JSX of the button or element to trigger the dropdown.
 *              This function receives `ref` and `onClick` from the DropdownMenu component.
 * 
 * 👉 `items`: An array of menu items with this structure:
 * 
 * [
 *   {
 *     label: 'Menu Item Text',      // Required: Text label for the menu item
 *     onClick: () => {},            // Required: Function to call on click
 *     icon: <SomeIcon />,           // Optional: JSX element (e.g., an icon component)
 *     className: 'custom-class'     // Optional: Additional CSS class for styling
 *   },
 *   ...
 * ]
 * 
 * 👉 `align`: Optional. Set the alignment of the dropdown relative to the trigger:
 *    - 'left' (default)
 *    - 'center'
 *
 * ✅ Example Usage:
 *
 * <DropdownMenu
 *   trigger={({ ref, onClick }) => (
 *     <button ref={ref} onClick={onClick}>Open Menu</button>
 *   )}
 *   items={[
 *     { label: 'Profile', onClick: () => console.log('Profile clicked'), icon: <UserIcon /> },
 *     { label: 'Logout', onClick: () => console.log('Logout clicked'), className: 'logout-style' },
 *   ]}
 *   align="left"
 * />
 */

export default function DropdownMenu({ trigger, items = [], align = 'left' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [positionStyle, setPositionStyle] = useState({});
  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  // Wrap the trigger in a clone to attach events and ref
  const clonedTrigger = trigger({
    ref: triggerRef,
    onClick: () => setIsOpen((prev) => !prev),
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const onClose = () => {
    setIsOpen(false);
  }

  useLayoutEffect(() => {
    if (isOpen && triggerRef.current && menuRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const menuRect = menuRef.current.getBoundingClientRect();

      let left = triggerRect.left + window.scrollX;
      if (align === 'center') {
        left = triggerRect.left + window.scrollX + (triggerRect.width / 2) - (menuRect.width / 2);
      } else if (align === 'left') {
        left = triggerRect.right + window.scrollX - menuRect.width;
      }

      const top = triggerRect.bottom + window.scrollY + 2;

      setPositionStyle({
        position: 'absolute',
        top: `${top}px`,
        left: `${left}px`,
        zIndex: 9999,
      });
    }
  }, [isOpen, align]);
  
  return (
    <div >
      {clonedTrigger}

      {isOpen && (
       <div ref={menuRef} className={style.dropdown_menu} style={positionStyle} >
       {items.map(({ label, onClick,icon, className }, idx) => (
        <div
          key={idx}
          className={`${style.dropdown_item} ${className || ''}`}
          onClick={() => {
            onClick();
            onClose();
            
          }}
        >
          {icon && <span className={style.dropdown_icon}>{icon}</span>}
          {label && <span>{label}</span>}
        </div>
       ))}
       </div>
      )}
    </div>
  );
}
