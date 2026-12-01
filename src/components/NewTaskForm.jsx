import { useId, useState } from 'react';
import PropTypes from 'prop-types';

const taskForm = {
    title : '',
    description : '',
    goal : '',
}

const NewTaskForm = ({ onNewTask }) => {
  const localId = useId();

  const [newTask, setNewTask] = useState(taskForm);

  const handleTaskChange = (event) => {
  const taskChange = {
    ...newTask,
    [event.target.name]: event.target.value,
  };
  setNewTask(taskChange);
};

  const handleSubmit = event => {
    event.preventDefault();
    
    const newTaskData = {
        title: newTask.title,
        description: newTask.description,
        goal: newTask.goal ? newTask.goal : null,
    };
    
    onNewTask(newTaskData);
    
    
    setNewTask(taskForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor={`title${localId}`}>Task Title: </label>
      <input type="text" id={`title${localId}`} name="title" value={newTask.title}
        onChange={handleTaskChange} />
         <label htmlFor={`description${localId}`}>Task Description: </label>
      <input type="text" id={`description${localId}`} name="description" value={newTask.description}
        onChange={handleTaskChange} />
         <label htmlFor={`goal${localId}`}>Task Goal: </label>
      <input type="text" id={`goal${localId}`} name="goal" value={newTask.goal}
        onChange={handleTaskChange} />
      <div>
        <input type="submit" value="Add a task" />
      </div>
    </form>
  );
};

NewTaskForm.propTypes = {
  onNewTask: PropTypes.func.isRequired,
};

export default NewTaskForm;