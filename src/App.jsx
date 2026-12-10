import axios from 'axios';
import TaskList from './components/TaskList.jsx';
import NewTaskForm from './components/NewTaskForm.jsx';
import './App.css';
import { useState, useEffect } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);

  const getAPIEndpoint = () => {
    if (process.env.NODE_ENV === 'production') {
      return process.env.TASK_LIST_API_ENDPOINT;
    } else {
      return 'http://localhost:5000';
    }
  };

  const deserializeTaskJSON = (taskData) => {
    return taskData.map((task) => ({
      id: task.id,
      title: task.title,
      isComplete: task.is_complete,
    }));
  };

  const commitTaskChanges = (taskId, updatedTask) => {
    if (updatedTask.delete === true) {
      axios.delete(`${getAPIEndpoint()}/tasks/${taskId}`)
        .then(() => {
          console.log(`Task ${taskId} deleted successfully`);
        });
    } else if (Object.hasOwn(updatedTask, 'isComplete')) {
      let updateRoute = `${getAPIEndpoint()}/tasks/${taskId}/`;
      updateRoute += (updatedTask.isComplete ? 'mark_complete' : 'mark_incomplete');

      axios.patch(updateRoute)
        .then(() => {
          console.log(`Task ${taskId} updated successfully`);
        });
    }
  };

  const toggleTaskDone = (taskId) => {
    const task = tasks.find((task) => task.id === taskId);
    const updatedTask = { ...task, isComplete: !task.isComplete };

    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === taskId ? updatedTask : task))
    );

    commitTaskChanges(taskId, updatedTask);
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));

    commitTaskChanges(taskId, { delete: true });
  };

  const addTask = (title) => {
    axios.post(`${getAPIEndpoint()}/tasks`, {
      title: title,
      description: '',
    })
      .then(() => {
        return axios.get(`${getAPIEndpoint()}/tasks`);
      })
      .then((response) => {
        setTasks(deserializeTaskJSON(response.data));
      });
  };

  useEffect(() => {
    const fetchTasks = () => {
      axios.get(`${getAPIEndpoint()}/tasks`)
        .then((response) => {
          setTasks(deserializeTaskJSON(response.data));
        });
    };

    fetchTasks();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>
          <NewTaskForm addTask={addTask} />
          <TaskList
            tasks={tasks}
            toggleTaskDone={toggleTaskDone}
            deleteTask={deleteTask}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
