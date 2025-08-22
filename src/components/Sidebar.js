import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCustomer, addCustomer } from '../redux/taskSlice';

export default function Sidebar() {
  const dispatch = useDispatch();
  const customers = useSelector(state => state.tasks.customers);
  const selectedCustomer = useSelector(state => state.tasks.selectedCustomer);
  const [newCustomer, setNewCustomer] = useState('');

  const handleAddCustomer = () => {
    if(newCustomer.trim()){
      dispatch(addCustomer(newCustomer));
      setNewCustomer('');
    }
  };

  return (
    <aside style={{ width: 220, background: '#eee', padding: 16 }}>
      <h3>Dashboard</h3>
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {customers.map(cust => (
          <li
            key={cust}
            onClick={() => dispatch(selectCustomer(cust))}
            style={{
              cursor: 'pointer',
              padding: 8,
              backgroundColor: selectedCustomer === cust ? '#6a11cb' : 'transparent',
              color: selectedCustomer === cust ? 'white' : 'black',
              borderRadius: 4,
              marginBottom: 5,
            }}
          >
            {cust}
          </li>
        ))}
      </ul>
      <input
        type="text"
        value={newCustomer}
        onChange={e => setNewCustomer(e.target.value)}
        placeholder="Add Customer"
        style={{ width: '100%', marginBottom: 8, padding: 6, boxSizing: 'border-box' }}
      />
      <button onClick={handleAddCustomer} style={{ width: '100%', padding: 8, cursor: 'pointer' }}>
        Add Customer
      </button>
    </aside>
  );
}
