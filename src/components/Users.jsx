// src/components/Users.jsx
import { useEffect, useState } from "react";
import "./Users.css";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="user-container">
      {users.map((user) => (
        <div key={user.id} className="user-card">
          <div className="user-avatar">
            {user.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="user-info">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
            <p>{user.email}</p>
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
            <p>
              <strong>City:</strong> {user.address.city}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
