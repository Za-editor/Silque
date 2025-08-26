import React from 'react'
import { useSearchParams } from 'react-router-dom';

const SortOptions = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const handleSortchange = (e) => {
        const sortBy = e.target.value
        searchParams.set("sortBy", sortBy)
        setSearchParams(searchParams)
    }
  return (
    <div className="mb-4 flex items-center justify-end">
          <select
              onChange={handleSortchange}
              value={searchParams.get("sortBy") || ""}
        name=""
        id="sort"
        className="border p-2 rounded-md focus:outline-none"
      >
        <option value="">Default</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to low</option>
        <option value="popularity">Populatrity</option>
      </select>
    </div>
  );
}

export default SortOptions