import React from 'react';

function TodoFooter({ remainingCount, completedCount, onDeleteAll }) {
  const handleDeleteAll = () => {
    if (window.confirm('Удалить все задачи?')) {
      onDeleteAll();
    }
  };

  return (
    <div className="footer-stats">
      <span className="stats-info">
        📌 {remainingCount} осталось, {completedCount} выполнено
      </span>
      <button onClick={handleDeleteAll} className="delete-all-btn">
        Удалить всё
      </button>
    </div>
  );
}

export default TodoFooter;