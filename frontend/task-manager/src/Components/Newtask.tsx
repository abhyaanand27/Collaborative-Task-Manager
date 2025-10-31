import React from 'react';
import Inputfield from './Inputfield';

type TaskData = {
  title: string;
  content: string;
};

type NewProps = {
  onAddTask: (tasks: TaskData) => void;
};

const Newtask: React.FC<NewProps> = (props) => {
  const taskHandler = (tasks: TaskData) => {
    const newTasks = {
      ...tasks,
      id: Math.random().toString(),
    };
    props.onAddTask(newTasks);
  };

  return (
    <div>
      <Inputfield onSaveTaskData={taskHandler} />
    </div>
  );
};

export default Newtask;
