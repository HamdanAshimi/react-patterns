import { useState, useRef } from "react";

export default function SearchableList({ items, itemKeyFn, children }) {
  const lastChange = useRef();
  const [searchTerm, setSearchTerm] = useState("");

  const searchResults = items.filter((item) =>
    JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase()),
  ); // Filter items based on the search term

  function handleChange(event) {
    if (lastChange.current) {
      clearTimeout(lastChange.current);
    } // Clear the previous timeout to avoid multiple updates when typing

    lastChange.current = setTimeout(() => {
      lastChange.current = null; // Reset the lastChange ref to null after the timeout
      setSearchTerm(event.target.value);
    }, 500); // Debounce the search input to avoid excessive filtering
  }

  return (
    <div className="searchable-list">
      <input type="text" placeholder="Search..." onChange={handleChange} />
      <ul>
        {searchResults.map((item) => (
          <li key={itemKeyFn(item)}>{children(item)}</li> // Render the filtered items using the provided children function
        ))}
      </ul>
    </div>
  );
}
