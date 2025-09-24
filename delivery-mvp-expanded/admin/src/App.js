import React, {useEffect, useState} from 'react';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:4000/api' });

function App(){
  const [stores, setStores] = useState([]);
  useEffect(()=>{ API.get('/stores').then(r=>setStores(r.data)).catch(()=>{}); },[]);
  return (
    <div style={{padding:20}}>
      <h1>Admin - Stores</h1>
      <ul>
        {stores.map(s=> <li key={s.id}>{s.name} - {s.address}</li>)}
      </ul>
      <p>Use the backend admin endpoints (POST/PUT/DELETE /api/stores) with a JWT from the admin user to manage stores.</p>
    </div>
  );
}
export default App;
