export default function SearchableList({ items, renderItem, className }) {
  return (
    <div className="searchable-list">
      <input type="text" placeholder="Search..." />
      <ul>
        {items.map((item) => (
            <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
