import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ tasks, onToggleTask, onDeleteTask, onEditTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">✨</span>
        <p>Задач пока нет</p>
        <small>Добавьте первую задачу выше</small>
      </div>
    );
  }

  return (
    <div className="tasks-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
          onEdit={onEditTask}
        />
      ))}
    </div>
  );
}

export default TodoList;