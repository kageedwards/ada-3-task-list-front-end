import axios from 'axios';
import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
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

    fetchTasks();
  }, []);

  const commitTaskChanges = (taskId, updatedTask) => {
    if (updatedTask.delete === true) {
      axios.delete(`{$apiEndpoint}/tasks/${taskId}`)
        .then(() => {
          console.log(`Task ${taskId} deleted successfully`);
        });
    } else if (Object.hasOwn(updatedTask, 'isComplete')) {
      const updatedTask = tasks.find((task) => task.id === taskId);

      let updateRoute = `{$apiEndpoint}/tasks/${taskId}/`;
      updateRoute += (updatedTask.isComplete ? 'mark_complete' : 'mark_incomplete');

      axios.patch(updateRoute)
        .then(() => {
          console.log(`Task ${taskId} updated successfully`);
        });
    }
  };

  const toggleTaskDone = (taskId) => {
    setTasks((prevTasks) => {
      prevTasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, isComplete: !task.isComplete };
        } else {
          return task;
        }
      });
    });

    const updatedTask = tasks.find((task) => task.id === taskId);
    commitTaskChanges(taskId, { isComplete: updatedTask.isComplete });
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));

    commitTaskChanges(taskId, false);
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
