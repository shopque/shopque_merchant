'use client';

import { useState } from 'react';
import { DownArrowIcon, UpArrowIcon } from '@/assets/reactIcons/index';
import style from './style.module.scss';
import Link from 'next/link';
import MyImage from '../Reusable/MyImage';
import { Button } from '../Reusable/button';
import { useAuthContext } from '@/shared/handlers/AuthProvider/useAuthContext';

export default function Navbar({ navItems }) {
  const [openItems, setOpenItems] = useState({});
  const { logout } = useAuthContext()

  const handleToggle = (index) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className={style.mobile_navbar}>
      <div className='relative w-[80%] mx-auto h-[100px]' >
        <MyImage src={'/assets/logos/logo.png'} alt="Hero Banner" width={200} height={50} priority />
      </div>

      <div
        className={`${style.drawer}`}
      >
        {navItems.map((item, index) => (
          <div key={index} className={style.nav_item}>
            <div className={style.nav_main} onClick={() => handleToggle(index)}>
              <span>{item.label}</span>
              {item.children.length > 0 && (
                <span className={style.chevron}>
                  {openItems[index] ? <UpArrowIcon /> : <DownArrowIcon />}
                </span>
              )}
            </div>

            {item.children.length > 0 && openItems[index] && (
              <div className={style.sub_items}>
                {item.children.map((subItem, subIndex) => (
                  <Link key={subIndex} href={subItem.route}>
                    <div className={style.sub_label}>
                      <span>{subItem.label}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className=" !mx-auto !mb-4 !mt-auto" >
        <Button onClick={()=>{logout('Logged out successfully','/merchant/login')}} className='!px-4' > Logout </Button>
      </div>
    </div>
  );
}
