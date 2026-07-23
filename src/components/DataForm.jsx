import { useEffect, useState } from "react";
import { addDoc, collection, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

function DataForm({ selectedTask, clearSelection }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (selectedTask) {
      setTitle(selectedTask.title);
      setDescription(selectedTask.description);
      setStatus(selectedTask.status);
    } else {
      setTitle("");
      setDescription("");
      setStatus("Pending");
    }
  }, [selectedTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      return;
    }

    const task = {
      title,
      description,
      status,
      createdAt: new Date().toLocaleString()
    };

    try {
      if (selectedTask) {
        await updateDoc(doc(db, "tasks", selectedTask.id), task);
        clearSelection();
      } else {
        await addDoc(collection(db, "tasks"), task);
      }

      setTitle("");
      setDescription("");
      setStatus("Pending");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="form-section">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button type="submit">
          {selectedTask ? "Update Task" : "Add Task"}
        </button>

        {selectedTask && (
          <button
            type="button"
            className="cancel-btn"
            onClick={clearSelection}
          >
            Cancel
          </button>
        )}
      </form>
    </section>
  );
}

export default DataForm;