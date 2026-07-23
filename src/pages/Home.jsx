import { useState } from "react";
import Header from "../components/Header";
import DataForm from "../components/DataForm";
import DataList from "../components/DataList";

function Home() {
  const [selectedTask, setSelectedTask] = useState(null);

  const handleEdit = (task) => {
    setSelectedTask(task);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const clearSelection = () => {
    setSelectedTask(null);
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <DataForm
          selectedTask={selectedTask}
          clearSelection={clearSelection}
        />

        <DataList onEdit={handleEdit} />
      </main>

      <footer className="footer">
        <p>React Firebase Data Manager © 2026</p>
      </footer>
    </div>
  );
}

export default Home;