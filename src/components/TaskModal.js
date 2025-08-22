import React, { useState } from 'react';

export default function TaskModal({ onSave, onCancel }) {
  const [taskName, setTaskName] = useState('');
  const [taskLevel, setTaskLevel] = useState('');
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = () => {
    if (!taskName || !taskLevel) {
      alert('Please fill task name and level');
      return;
    }
    onSave({ taskName, taskLevel, image });
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        background: 'white',
        borderRadius: 8,
        padding: 20,
        width: 320,
        boxSizing: 'border-box',
      }}>
        <h2>Add New Task</h2>
        <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginBottom: 12 }} />
        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={e => setTaskName(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 12 }}
        />
        <input
          type="text"
          placeholder="Task Level"
          value={taskLevel}
          onChange={e => setTaskLevel(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 12 }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={handleSubmit} style={{ padding: '8px 16px' }}>Save</button>
          <button onClick={onCancel} style={{ padding: '8px 16px' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
