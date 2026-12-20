export default function Stats({ total, active, completed }) {
  return (
    <div className="stats">
      <span>Всего: <b>{total}</b></span> | 
      <span> Осталось: <b>{active}</b></span> | 
      <span> Выполнено: <b>{completed}</b></span>
    </div>
  );
}