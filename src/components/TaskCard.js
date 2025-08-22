import React from 'react';
import { useDispatch } from 'react-redux';
import { moveTaskForward, moveTaskBackward, deleteTask, statuses } from '../redux/taskSlice';

export default function TaskCard({ task }) {
  const dispatch = useDispatch();

  const currentIndex = statuses.indexOf(task.status);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === statuses.length - 1;

  return (
    <div style={{
      background: 'white',
      padding: 12,
      marginBottom: 12,
      borderRadius: 6,
      boxShadow: '0 0 5px rgba(0,0,0,0.1)',
    }}>
      {task.image && (
        <img
          src={task.image}
          alt="task"
          style={{ width: '100%', maxHeight: 150, objectFit: 'cover', borderRadius: 4, marginBottom: 8 }}
        />
      )}
      <h4>{task.taskName}</h4>
      <p>Level: {task.taskLevel}</p>

      <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
        {/* Back button if not in backlog */}
        {!isFirst && (
          <button
            onClick={() => dispatch(moveTaskBackward(task.id))}
            style={{
              flex: 1,
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#ddd',
              border: 'none',
              borderRadius: 4,
            }}
          >
            {statuses[currentIndex - 1]}
          </button>
        )}

        {/* Forward button if not completed */}
        {!isLast && (
          <button
            onClick={() => dispatch(moveTaskForward(task.id))}
            style={{
              flex: 1,
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#2575fc',
              border: 'none',
              color: 'white',
              borderRadius: 4,
            }}
          >
            {statuses[currentIndex + 1]}
          </button>
        )}

        {/* Delete button if completed */}
        {isLast && (
          <button
            onClick={() => dispatch(deleteTask(task.id))}
            style={{
              flex: 1,
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#ff4d4f',
              border: 'none',
              color: 'white',
              borderRadius: 4,
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
