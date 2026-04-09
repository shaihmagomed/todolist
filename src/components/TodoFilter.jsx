// src/components/TodoFilter.jsx
import React from 'react'

function TodoFilter({ filter, setFilter, totalCount, remainingCount, completedCount, onClearCompleted }) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          onClick={() => setFilter('all')}
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
        >
          Все ({totalCount})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
        >
          Активные ({remainingCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
        >
          Выполненные ({completedCount})
        </button>
      </div>
      <button 
        onClick={onClearCompleted} 
        className="clear-btn"
        disabled={completedCount === 0}
        style={{ opacity: completedCount === 0 ? 0.4 : 1, cursor: completedCount === 0 ? 'not-allowed' : 'pointer' }}
      >
        Очистить выполненные
      </button>
    </div>
  )
}

export default TodoFilter