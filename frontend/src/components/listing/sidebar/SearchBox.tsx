'use client'

import React, { useState, useEffect } from "react";

interface SearchBoxProps {
  filterFunctions: {
    setSearchQuery: (query: string) => void;
    localFilter?: boolean;
  }
}

const SearchBox = ({ filterFunctions }: SearchBoxProps) => {
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    if (filterFunctions.localFilter) {
      // Filtrage local immédiat
      filterFunctions.setSearchQuery(searchValue);
    } else {
      // Filtrage API avec délai
      const timeoutId = setTimeout(() => {
        filterFunctions.setSearchQuery(searchValue);
      }, 500);

      return () => clearTimeout(timeoutId);
    }
  }, [searchValue]);

  return (
    <div className="search_area">
      <input
        type="text"
        className="form-control"
        placeholder="What are you looking for?"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <label>
        <span className="flaticon-search" />
      </label>
    </div>
  );
};

export default SearchBox;