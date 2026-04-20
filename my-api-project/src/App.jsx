import { useState,useEffect } from "react";
import myImage from './unnamed.jpg'
function App() {
const [users,setUsers] = useState([]);
const fetchUsers = () => {
  fetch('https://randomuser.me/api/?results=6')
  .then((Response) => Response.json ())
  .then((data) => {
    setUsers(data.results);
  }) 
  .catch((error) => console.log('Error fetching Data:',error));
}

useEffect(() => {
    fetchUsers();
  },[])


return (
    <div style={{ 
      backgroundImage: `url(${myImage})`, 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      padding: '20px',
      color: 'white'
    }}>
      <h1 style={{ textAlign: 'center', textShadow: '2px 2px 4px #000' }}>
        My Professional User List
      </h1>

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '20px' 
      }}>
        {users.map((user, index) => (
          <div key={index} style={{ 
            background: 'rgba(255, 255, 255, 0.2)', 
            backdropFilter: 'blur(10px)',
            padding: '15px',
            borderRadius: '15px',
            width: '250px',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.3)'
          }}>
            <img 
              src={user.picture.large} 
              alt="user" 
              style={{ borderRadius: '50%', border: '3px solid white' }} 
            />
            <h3 style={{ margin: '10px 0' }}>
              {user.name.first} {user.name.last}
            </h3>
            <p style={{ fontSize: '14px' }}>{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;