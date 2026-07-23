import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import DataCard from "./DataCard";

function DataList({ onEdit }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const taskQuery = query(collection(db, "tasks"));

    const unsubscribe = onSnapshot(taskQuery, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setTasks(data);
    });

    return () => unsubscribe();
  }, []);

  if (tasks.length === 0) {
    return (
      <section className="list-section">
        <div className="empty-state">
          <h3>No Tasks Found</h3>
          <p>Add your first task to begin.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="list-section">
      <div className="task-list">
        {tasks.map((task) => (
          <DataCard
            key={task.id}
            task={task}
            onEdit={onEdit}
          />
        ))}
      </div>
    </section>
  );
}

export default DataList;