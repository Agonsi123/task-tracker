import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  function addTask(e) {
  e.preventDefault();

  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    alert("Please enter a task title.");
    return;
  }

  if (!["low", "medium", "high"].includes(priority)) {
    alert("Please select a valid priority.");
    return;
  }

  if (dueDate) {
    const validDateFormat = /^\d{4}-\d{2}-\d{2}$/.test(dueDate);
    const parsedDate = new Date(`${dueDate}T00:00:00.000Z`);
    const isValidDate =
      validDateFormat &&
      !Number.isNaN(parsedDate.getTime()) &&
      parsedDate.toISOString().slice(0, 10) === dueDate;

    if (!isValidDate) {
      alert("Please enter a valid due date.");
      return;
    }
  }

  fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: trimmedTitle,
      priority,
      due_date: dueDate,
    }),
  })
    .then((res) => res.json())
    .then((task) => {
      setTasks((currentTasks) => [task, ...currentTasks]);
      setTitle("");
      setPriority("medium");
      setDueDate("");
    });
}

  // function addTask(e) {
  //   e.preventDefault();
  //   fetch("/api/tasks", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ title, priority, due_date: dueDate }),
  //   })
  //     .then((res) => res.json())
  //     .then((task) => {
  //       setTasks([task, ...tasks]);
  //       setTitle("");
  //       setPriority("medium");
  //       setDueDate("");
  //     });
  // }

  function toggleDone(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: t.title,
        priority: t.priority,
        due_date: t.due_date,
        done: !t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
      });
  }

  function saveEdit(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        priority: t.priority,
        due_date: t.due_date,
        done: t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
        setEditingId(null);
      });
  }

  function deleteTask(id) {
    fetch("/api/tasks/" + id, { method: "DELETE" }).then(() => {
      setTasks(tasks.filter((x) => x.id !== id));
    });
  }

  let shown = tasks;
  if (filter === "active") shown = tasks.filter((t) => !t.done);
  if (filter === "done") shown = tasks.filter((t) => t.done);
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <h1 className="task-title">
        <span className="task-title-gold">Task</span>
        <span className="task-title-purple">Tracker</span>
      </h1>

      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task"
          required
          className="task-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="select priority-select"
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="select"
        />
        <button 
          type="submit"
          className="addBtn"
        >
          Add
        </button>
      </form>

      <div className="filter-controls">
        <span>Show:</span>
        <button
          className={`filter-button allBtn${filter === "all" ? " selected" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`filter-button activeBtn${filter === "active" ? " selected" : ""}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`filter-button doneBtn${filter === "done" ? " selected" : ""}`}
          onClick={() => setFilter("done")}
        >
          Done
        </button>{" "}
        <span className="remaining-count">{remaining} left</span>
      </div>

      <table className="task-table" border="1" cellPadding="4">
        <thead>
          <tr>
            <th>Done</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Due</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((t) => (
            <tr key={t.id}>
              <td>
                <input
                  type="checkbox"
                  checked={!!t.done}
                  onChange={() => toggleDone(t)}
                />
              </td>
              <td className={t.done ? "task-title done" : "task-title"}>
                {editingId === t.id ? (
                  <span className="table-actions">
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="select"
                    />
                    <button onClick={() => saveEdit(t)} className="saveBtn">Save</button>
                    <button onClick={() => setEditingId(null)} className="cancelBtn">Cancel</button>
                  </span>
                ) : (
                  t.title
                )}
              </td>
              <td className={`priority priority-${t.priority}`}>{t.priority}</td>
              <td>{t.due_date}</td>
              <td>
                <div className="table-actions">
                  <button
                    onClick={() => {
                      setEditingId(t.id);
                      setEditTitle(t.title);
                    }}
                    className="editBtn"
                  >
                    Edit
                  </button>
                  <button onClick={() => deleteTask(t.id)} className="delBtn">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}




// import { useState, useEffect } from "react";

// export default function App() {
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");
//   const [priority, setPriority] = useState("medium");
//   const [dueDate, setDueDate] = useState("");
//   const [filter, setFilter] = useState("all");
//   const [editingId, setEditingId] = useState(null);
//   const [editTitle, setEditTitle] = useState("");

//   useEffect(() => {
//     fetch("/api/tasks")
//       .then((res) => res.json())
//       .then((data) => setTasks(data));
//   }, []);

//   function addTask(e) {
//     e.preventDefault();
//     fetch("/api/tasks", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: title, priority: priority, due_date: dueDate }),
//     })
//       .then((res) => res.json())
//       .then((task) => {
//         setTasks([task, ...tasks]);
//         setTitle("");
//         setPriority("medium");
//         setDueDate("");
//       });
//   }

//   function toggleDone(t) {
//     fetch("/api/tasks/" + t.id, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: t.title, priority: t.priority, due_date: t.due_date, done: !t.done }),
//     })
//       .then((res) => res.json())
//       .then((updated) => {
//         setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
//       });
//   }

//   function saveEdit(t) {
//     fetch("/api/tasks/" + t.id, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ title: editTitle, priority: t.priority, due_date: t.due_date, done: t.done }),
//     })
//       .then((res) => res.json())
//       .then((updated) => {
//         setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
//         setEditingId(null);
//       });
//   }

//   function deleteTask(id) {
//     fetch("/api/tasks/" + id, { method: "DELETE" }).then(() => {
//       setTasks(tasks.filter((x) => x.id !== id));
//     });
//   }

//   let shown = tasks;
//   if (filter === "active") shown = tasks.filter((t) => !t.done);
//   if (filter === "done") shown = tasks.filter((t) => t.done);
//   const remaining = tasks.filter((t) => !t.done).length;

//   return (
//     <div style={{ width: 900, margin: 20, fontFamily: "Times New Roman" }}>
//       <h1>Task Tracker</h1>

//       <form onSubmit={addTask}>
//         <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task" style={{ width: 300 }} />
//         <select value={priority} onChange={(e) => setPriority(e.target.value)}>
//           <option value="low">low</option>
//           <option value="medium">medium</option>
//           <option value="high">high</option>
//         </select>
//         <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
//         <button type="submit">Add</button>
//       </form>

//       <p>
//         Show:{" "}
//         <button onClick={() => setFilter("all")} style={{ fontWeight: filter === "all" ? "bold" : "normal" }}>All</button>
//         <button onClick={() => setFilter("active")} style={{ fontWeight: filter === "active" ? "bold" : "normal" }}>Active</button>
//         <button onClick={() => setFilter("done")} style={{ fontWeight: filter === "done" ? "bold" : "normal" }}>Done</button>
//         {" "}{remaining} left
//       </p>

//       <table border="1" cellPadding="4" style={{ width: 900, borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>Done</th>
//             <th>Task</th>
//             <th>Priority</th>
//             <th>Due</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {shown.map((t) => (
//             <tr key={t.id}>
//               <td><input type="checkbox" checked={!!t.done} onChange={() => toggleDone(t)} /></td>
//               <td style={{ textDecoration: t.done ? "line-through" : "none" }}>
//                 {editingId === t.id ? (
//                   <span>
//                     <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
//                     <button onClick={() => saveEdit(t)}>Save</button>
//                     <button onClick={() => setEditingId(null)}>Cancel</button>
//                   </span>
//                 ) : (
//                   t.title
//                 )}
//               </td>
//               <td style={{ color: t.priority === "high" ? "red" : t.priority === "medium" ? "orange" : "green" }}>{t.priority}</td>
//               <td>{t.due_date}</td>
//               <td>
//                 <button onClick={() => { setEditingId(t.id); setEditTitle(t.title); }}>Edit</button>
//                 <button onClick={() => deleteTask(t.id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
