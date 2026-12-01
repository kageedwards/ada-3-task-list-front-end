import axios from 'axios';
import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';

const TASKS = [
  {
    id: 1,
    title: "Mow the lawn",
    isComplete: false,
  },
  {
    id: 2,
    title: "Cook Pasta",
    isComplete: true,
  },
];

const App = () => {
  const [tasks, setTasks] = useState([]);

  const deserializeTaskJSON = (taskData) => {
    return taskData.map((task) => ({
      id: task.id,
      title: task.title,
      isComplete: task.is_complete,
    }));
  };

  const fetchTasks = () => {
    axios.get(`{$apiEndpoint}/tasks`)
      .then((response) => {
        setTasks(deserializeTaskJSON(response.data));
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const toggleTaskDone = (taskId) => {
    setTasks((prevTasks) => 
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, isComplete: !task.isComplete };
        } else {
          return task;
        }
      })
    );

    const updatedTask = tasks.find((task) => task.id === taskId);

    if (updatedTask.isComplete) {
      const updateRequestRoute = `{$apiEndpoint}/tasks/${taskId}/mark_complete`;
    } else {
      const updateRequestRoute = `{$apiEndpoint}/tasks/${taskId}/mark_incomplete`;
    }

    const updateRequest = axios.patch(updateRequestRoute)
      .then(() => {
        console.log(`Task ${taskId} updated successfully`);
      }).catch((error) => {
        console.error(`Error updating task ${taskId}:`, error);
      });
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => 
      prevTasks.filter((task) => task.id !== taskId)
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>
          <TaskList tasks={tasks} toggleTaskDone={toggleTaskDone} deleteTask={deleteTask}></TaskList>
        </div>
      </main>
    </div>
  );
};

export default App;
