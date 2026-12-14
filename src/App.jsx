import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim() || !course) {
      alert("Please fill all fields!");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert("Enter a valid email!");
      return;
    }

    const student = {
      id: editId || Date.now(),
      name,
      email,
      phone,
      course
    };

    if (editId) {
      setStudents(students.map(s =>
        s.id === editId ? student : s
      ));
      setEditId(null);
    } else {
      setStudents([...students, student]);
    }

    setName("");
    setEmail("");
    setPhone("");
    setCourse("");
  }

  function editStudent(student) {
    setName(student.name);
    setEmail(student.email);
    setPhone(student.phone);
    setCourse(student.course);
    setEditId(student.id);
  }

  function deleteStudent(id) {
    setStudents(students.filter(s => s.id !== id));
  }

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Student Management System</h1>
        <p>Register and manage student details easily</p>
      </header>

      <main>
        <section className="form-box">
          <h2>{editId ? "Edit Student" : "Student Registration"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Student Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              title="Enter a 10 digit phone number"
              required
            />

            <select
              value={course}
              onChange={e => setCourse(e.target.value)}
              required
            >
              <option value="">Select Course</option>
              <option value="CSE">Computer Science</option>
              <option value="IT">Information Technology</option>
              <option value="AIML">AI & ML</option>
              <option value="ECE">Electronics</option>
            </select>

            <button type="submit">
              {editId ? "Update Student" : "Register Student"}
            </button>
          </form>
        </section>

        <section className="list-box">
          <h2>Student Details</h2>

          <input
            placeholder="Search student by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <h3>Total Students: {students.length}</h3>

          {filteredStudents.length === 0 ? (
            <p className="empty">No students found.</p>
          ) : (
            filteredStudents.map(student => (
              <div className="student" key={student.id}>
                <div>
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                  <p>{student.phone}</p>
                  <p>Course: {student.course}</p>
                </div>

                <div className="actions">
                  <button onClick={() => editStudent(student)}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      </main>

      <footer>
        <p>Student Management App | React.js Project</p>
      </footer>
    </div>
  );
}

export default App;