export default function Filters({ currentFilter, onFilterChange }) {
  const filters = [
    { key: 'all', label: 'Все' },
    { key: 'active', label: 'Активные' },
    { key: 'completed', label: 'Завершённые' },
  ];

  return (
    <div className="filters">
      {filters.map((f) => (
        <button
          key={f.key}
          className={currentFilter === f.key ? 'active' : ''}
          onClick={() => onFilterChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}