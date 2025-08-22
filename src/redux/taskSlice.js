import { createSlice } from '@reduxjs/toolkit';

const statuses = ['backlog', 'inprogress', 'inreview', 'completed'];

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    customers: ['Customer A', 'Customer B'],
    selectedCustomer: null,
    tasks: [], // {id, customer, taskName, taskLevel, image, status}
  },
  reducers: {
    addCustomer(state, action) {
      if (action.payload.trim() && !state.customers.includes(action.payload.trim())) {
        state.customers.push(action.payload.trim());
      }
    },
    selectCustomer(state, action) {
      state.selectedCustomer = action.payload;
    },
    addTask(state, action) {
      state.tasks.push(action.payload);
    },
    moveTaskForward(state, action) {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        const idx = statuses.indexOf(task.status);
        if (idx < statuses.length - 1) {
          task.status = statuses[idx + 1];
        }
      }
    },
    moveTaskBackward(state, action) {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) {
        const idx = statuses.indexOf(task.status);
        if (idx > 0) {
          task.status = statuses[idx - 1];
        }
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
  },
});

export const { addCustomer, selectCustomer, addTask, moveTaskForward, moveTaskBackward, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
export { statuses };
