export default function SortControls({ currentSort, onSortChange }) {
  return (
    <div className="sort-controls">
      <label htmlFor="sort-select">Сортировка: </label>
      <select 
        id="sort-select" 
        value={currentSort} 
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="date-new">По дате (сначала новые)</option>
        <option value="date-old">По дате (сначала старые)</option>
        <option value="alpha-asc">По алфавиту (А→Я)</option>
        <option value="alpha-desc">По алфавиту (Я→А)</option>
      </select>
    </div>
  );
}