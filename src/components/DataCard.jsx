import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

function DataCard({ task, onEdit }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteDoc(doc(db, "tasks", task.id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="task-card">
      <div className="task-content">
        <h3>{task.title}</h3>

        <p>{task.description}</p>

        <span className={`status ${task.status.toLowerCase().replace(/\s/g, "-")}`}>
          {task.status}
        </span>

        <small>{task.createdAt}</small>
      </div>

      <div className="task-actions">
        <button
          className="edit-btn"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default DataCard;