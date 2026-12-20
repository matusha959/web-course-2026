import { useState } from 'react';

/**
 * Форма добавления новой задачи
 * @param {{ onAdd: (text: string, isCompleted: boolean) => void }} props
 */
export default function TodoForm({ onAdd }) {
  const [value, setValue] = useState('');
  const [isCompleted, setIsCompleted] = useState(false); // Стейт для выбора типа задачи

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return; 
    onAdd(value, isCompleted); // Передаем текст и статус
    setValue(''); 
    setIsCompleted(false); // Сбрасываем чекбокс после добавления
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Новая задача..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <label className="form-checkbox-label">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={(e) => setIsCompleted(e.target.checked)}
        />
        Выполнена
      </label>
      <button type="submit">Добавить</button>
    </form>
  );
}