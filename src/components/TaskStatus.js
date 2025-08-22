import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from './TaskCard';
import { statuses } from '../redux/taskSlice';

export default function TaskStatus() {
  const tasks = useSelector(state => state.tasks.tasks);
  const selectedCustomer = useSelector(state => state.tasks.selectedCustomer);

  return (
    <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
      {statuses.map(status => {
        const filtered = tasks.filter(t => t.status === status && t.customer === selectedCustomer);

        return (
          <div key={status} style={{
            background: '#f0f0f0',
            padding: 12,
            borderRadius: 8,
            minWidth: 250,
            flex: '1 1 250px',
            maxHeight: '80vh',
            overflowY: 'auto',
          }}>
            <h3 style={{ textTransform: 'capitalize' }}>
              {status} ({filtered.length})
            </h3>
            {filtered.length === 0 ? <p>No tasks</p> : filtered.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        );
      })}
    </div>
  );
}
