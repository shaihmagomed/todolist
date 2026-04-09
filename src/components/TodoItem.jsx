import React, { useState } from 'react';

function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const startEditing = () => {
    setIsEditing(true);
    setEditText(task.text);
  };

  const saveEdit = () => {
    if (editText.trim() === '') {
      onDelete(task.id);
    } else {
      onEdit(task.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditText(task.text);
    }
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={saveEdit}
            className="edit-input"
            autoFocus
          />
        ) : (
          <span className="task-text" onDoubleClick={startEditing}>
            {task.text}
          </span>
        )}
      </div>
      <div className="task-actions">
        {!isEditing && (
          <button
            onClick={startEditing}
            className="edit-task-btn"
            title="Редактировать (двойной клик)"
          >
            ✏️
          </button>
        )}
        <button
          onClick={() => onDelete(task.id)}
          className="delete-task-btn"
          title="Удалить"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TodoItem;