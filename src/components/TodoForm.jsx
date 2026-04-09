import React from 'react';

function TodoForm({ inputValue, setInputValue, onAddTask }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') onAddTask();
  };

  return (
    <div className="add-task-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Что нужно сделать?"
        className="task-input"
      />
      <button onClick={onAddTask} className="add-btn">+ Добавить</button>
    </div>
  );
}

export default TodoForm;