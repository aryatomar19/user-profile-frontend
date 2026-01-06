import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(null);   // ✅ FIX 1: added image state
  const [users, setUsers] = useState([]);

  const BACKEND_URL = "http://35.154.36.68:4000";

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/users`);
      setUsers(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const submitForm = async (e) => {
    e.preventDefault();

    if (!name || !email || !image) {
      alert("All fields are required");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("image", image);

    try {
      await axios.post(`${BACKEND_URL}/add-user`, formData);
      alert("User added successfully");
      setName("");
      setEmail("");
      setImage(null);
      fetchUsers();
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>User Profile App</h2>

      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h3>Users List</h3>

      {users.length === 0 && <p>No users found</p>}

      {users.map((user) => (
        <div key={user.id} style={{ marginBottom: "20px" }}>
          <p><b>{user.name}</b> - {user.email}</p>
          <img src={user.image} alt="user" width="150" />
        </div>
      ))}
    </div>
  );
}

export default App;
