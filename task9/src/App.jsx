import { useState, useCallback, useMemo, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import SortControls from './components/SortControls';
import Stats from './components/Stats';
import TodoList from './components/TodoList';

const getInitialTodos = () => {
  const saved = localStorage.getItem('todos-react');
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Ошибка парсинга localStorage", e);
    }
  }
  return [
    { id: crypto.randomUUID(), text: "Сделать лабу 8-9", completed: false, createdAt: Date.now() }
  ];
};

export default function App() {
  const [todos, setTodos] = useState(getInitialTodos);
  const [filter, setFilter] = useState('all'); 
  const [sortBy, setSortBy] = useState('date-new'); 

  useEffect(() => {
    localStorage.setItem('todos-react', JSON.stringify(todos));
  }, [todos]);

  
  const handleAddTodo = useCallback((text, isCompleted) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: isCompleted, 
      createdAt: Date.now()
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const handleToggle = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const { processedTodos, stats } = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;

    let filtered = todos;
    if (filter === 'active') filtered = todos.filter((t) => !t.completed);
    if (filter === 'completed') filtered = todos.filter((t) => t.completed);

    let sorted = [...filtered]; 
    
    if (sortBy === 'date-new') {
      sorted.sort((a, b) => b.createdAt - a.createdAt); 
    } else if (sortBy === 'date-old') {
      sorted.sort((a, b) => a.createdAt - b.createdAt); 
    } else if (sortBy === 'alpha-asc') {
      sorted.sort((a, b) => a.text.localeCompare(b.text)); 
    } else if (sortBy === 'alpha-desc') {
      sorted.sort((a, b) => b.text.localeCompare(a.text)); 
    }

    return {
      processedTodos: sorted,
      stats: { total, active, completed }
    };
  }, [todos, filter, sortBy]);

  return (
    <div className="app-container">
      <h1>Todo List (React)</h1>
      
      <TodoForm onAdd={handleAddTodo} />
      
      <div className="controls-row">
        <Filters currentFilter={filter} onFilterChange={setFilter} />
        <SortControls currentSort={sortBy} onSortChange={setSortBy} />
      </div>

      <Stats total={stats.total} active={stats.active} completed={stats.completed} />
      
      <TodoList
        todos={processedTodos}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}