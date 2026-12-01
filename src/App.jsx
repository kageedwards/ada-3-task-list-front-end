import TaskList from './components/TaskList.jsx';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

// const TASKS = [
//   {
//     id: 1,
//     title: 'Mow the lawn',
//     isComplete: false,
//   },
//   {
//     id: 2,
//     title: 'Cook Pasta',
//     isComplete: true,
//   },
// ];

const deployedURL = "https://task-list-api-4jvy.onrender.com"

const getAllTasksAPI = () => {
  return axios.get(`${deployedURL}/tasks`)
  .then(response => response.data)
}

const convertFromAPI = taskApi => {
  const newTask = {
    ...taskApi,
    isComplete : taskApi.completed_at ? taskApi.completed_at : false,
    goalId : taskApi.goal_id ? taskApi.goal_id : null,
    goal : taskApi.goal ? taskApi.goal : 'Not yet created'
  };

  delete newTask.completed_at;
  delete newTask.goal_id;
  delete newTask.goal;
  return newTask;
}

const taskIsCompleteApi = taskId => {
  return axios.patch(`${deployedURL}/tasks/${taskId}/mark_complete`);
};

const taskIsNotCompleteApi = taskId => {
  return axios.patch(`${deployedURL}/tasks/${taskId}/mark_incomplete`);
};

const unregisterTaskApi = taskId => {
  return axios.delete(`${deployedURL}/tasks/${taskId}`);
};

const App = () => {
  const [tasks, setTasks] = useState([]);

  const getAllTasks = () => {
    return getAllTasksAPI()
    .then(tasks => {
      const convertedTask = tasks.map(convertFromAPI)
      setTasks(convertedTask)
    })
  }

  const toggleTaskDone = (taskId) => {
    const targetTask = tasks.find(task => task.id === taskId)
    if (targetTask.isComplete) {
    return taskIsNotCompleteApi(taskId)
        .then(() => {
          setTasks(taskData => {
            return taskData.map(task => task.id === taskId ? {...task, isComplete : !task.isComplete } : task)
          })
        })
        }
    else {
      return taskIsCompleteApi(taskId)
      .then(() => {
        setTasks(taskData => {
          return taskData.map(task => task.id === taskId ? { ...task, isComplete : !task.isComplete } : task)
        })
      })
    }
      };
        

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(updatedTasks);
  };



//   const unregisterCat = (id) => {
//     return unregisterCatAPI(id)
//       .then(() => {
//         setCatData(catData => {
//           return catData.filter(cat => cat.id !== id);
//         });
//       });
//   };


  useEffect(() => {
    getAllTasks();
  }, []);

  return (
    <div className='App'>
      <header className='App-header'>
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <div>
          <TaskList
            tasks={tasks}
            toggleTaskDone={toggleTaskDone}
            deleteTask={deleteTask}
          ></TaskList>
        </div>
      </main>
    </div>
  );
};

export default App;

