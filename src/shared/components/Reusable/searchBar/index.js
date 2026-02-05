'use client'

import { SearchIcon, XIcon } from '@/assets/reactIcons/index';
import { useState } from 'react';
import style from './style.module.scss'

function SearchBar({ handleSearchSubmit, value, setvalue, placeholder = "search...", smallLetter = false }) {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="relative flex items-center">
      <form
        onSubmit={handleSearchSubmit}
        className={`${style.searchForm} ${showSearch ? style.expanded : style.collapsed}`}
      >
        <input
          type="text"
          value={value}
          onChange={(e) => smallLetter ? setvalue(e.target.value.toLowerCase()) : setvalue(e.target.value)}
          placeholder={placeholder}
          className={style.searchInput}
        />
        <button type="submit" className={style.searchButton}>
          Search
        </button>
        <XIcon
          className={style.closeIcon}
          onClick={() => setShowSearch(false)}
        />
      </form>

      {!showSearch && (
        <SearchIcon
          className="scale-110 hidden md:block cursor-pointer absolute right-0"
          onClick={() => setShowSearch(true)}
        />
      )}
    </div>
  );
}

export default SearchBar;
