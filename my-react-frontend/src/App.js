import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

function App() {

  const [user, setUser] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const API = "http://localhost:5000/api/tasks";

  // LOGIN
  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/api/users/login", {
      email, password
    });
    setUser(res.data.user._id);
    fetchTasks(res.data.user._id);
  };

  // SIGNUP
  const handleSignup = async () => {
    await axios.post("http://localhost:5000/api/users/signup", {
      name, email, password
    });
    alert("Signup Successful");
  };

  // FETCH TASKS
  const fetchTasks = async (uid = user) => {
    const res = await axios.get(`${API}?userId=${uid}`);
    setTasks(res.data);
  };

  // ADD TASK
  const addTask = async () => {
    if (!task) return;

    const res = await axios.post(API, {
      title: task,
      userId: user
    });

    setTasks([...tasks, res.data]);
    setTask("");
  };

  // COMPLETE TASK
  const completeTask = async (id) => {
    const res = await axios.put(`${API}/${id}`, { userId: user });
    setTasks(tasks.map((t)=> t._id === id ? res.data : t));
  };

  // DELETE TASK
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTasks(tasks.filter((t)=> t._id !== id));
  };

  // ================= LOGIN UI =================

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="card p-4 shadow" style={{ width: "350px" }}>
          <h3 className="text-center mb-3">Smart Task Manager</h3>

          <input className="form-control mb-2" placeholder="Name"
            onChange={(e)=>setName(e.target.value)} />

          <input className="form-control mb-2" placeholder="Email"
            onChange={(e)=>setEmail(e.target.value)} />

          <input type="password" className="form-control mb-3" placeholder="Password"
            onChange={(e)=>setPassword(e.target.value)} />

          <button className="btn btn-success w-100 mb-2" onClick={handleSignup}>
            Signup
          </button>

          <button className="btn btn-primary w-100" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    );
  }

  // ================= DASHBOARD UI =================

  return (
    <div className="bg-light min-vh-100">

      {/* NAVBAR */}
      <nav className="navbar navbar-dark bg-primary">
        <div className="container">
          <span className="navbar-brand">Smart Task Manager</span>
          <button className="btn btn-light btn-sm" onClick={()=>setUser(null)}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        {/* ADD TASK */}
        <div className="card p-3 shadow mb-4">
          <div className="input-group">
            <input
              className="form-control"
              placeholder="Enter task..."
              value={task}
              onChange={(e)=>setTask(e.target.value)}
            />
            <button className="btn btn-primary" onClick={addTask}>
              Add
            </button>
          </div>
        </div>

        {/* TASK LIST */}
        <div className="row">
          {tasks.map((t)=>(
            <div className="col-md-4 mb-3" key={t._id}>
              <div className="card shadow-sm p-3">

                <h5>
                  {t.title}
                  <span className={
                    t.completed
                      ? "badge bg-success ms-2"
                      : "badge bg-warning ms-2"
                  }>
                    {t.completed ? "Done" : "Pending"}
                  </span>
                </h5>

                <div className="mt-3 d-flex justify-content-between">
                  <button className="btn btn-success btn-sm"
                    onClick={()=>completeTask(t._id)}>
                    Complete
                  </button>

                  <button className="btn btn-danger btn-sm"
                    onClick={()=>deleteTask(t._id)}>
                     Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;