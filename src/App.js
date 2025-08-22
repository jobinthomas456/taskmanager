import React, { useState } from 'react';
import { Provider, useSelector, useDispatch } from 'react-redux';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskStatus from './components/TaskStatus';
import TaskModal from './components/TaskModal';
import { store } from './redux/store';
import { addTask } from './redux/taskSlice';
import './style.css'


function MainApp() {
  const dispatch = useDispatch();
  const selectedCustomer = useSelector(state => state.tasks.selectedCustomer);

  const [showModal, setShowModal] = useState(false);

  const handleSaveTask = (taskData) => {
    dispatch(addTask({
      ...taskData,
      id: Date.now(),
      customer: selectedCustomer,
      status: 'backlog',
    }));
    setShowModal(false);
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#fafafa' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 20, overflowY: 'auto' }}>
        <Header />
        {selectedCustomer ? (
          <>
            <button
              onClick={() => setShowModal(true)}
              style={{
                marginTop: 20,
                marginBottom: 10,
                padding: '10px 20px',
                backgroundColor: '#2575fc',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
              }}
            >
              + Add New Task
            </button>
            <TaskStatus />
          </>
        ) : (
          <p style={{ marginTop: 20 }}>Please select a customer from the dashboard.</p>
        )}

        {showModal && (
          <TaskModal onSave={handleSaveTask} onCancel={() => setShowModal(false)} />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}
