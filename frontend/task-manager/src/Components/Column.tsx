import React, { useState } from "react";
import Newtask from "./Newtask";
import Card from "./Card";
import { DragDropContext, Droppable,DropResult } from 'react-beautiful-dnd';

type Task = {
    id: string;
    title?: string;
    content?: string;
}

const Column: React.FC = () => {
  
    const [isAdding, setIsAdding] = useState(false);
    const [tasks, setTasks] = useState<Task[]>([]);

    const [isProgress, setIsProgress] = useState(false);
    const [progresstask, setProgress] = useState<Task[]>([]);

    const [isDone, setIsDone] = useState(false);
    const [taskDone, setTaskDone] = useState<Task[]>([]);

    const toggleIsAdding = () => {
        setIsAdding(!isAdding);
    };

    const toggleIsDone = () => {
      setIsDone(!isDone);
  };

  const toggleIsProgress = () => {
    setIsProgress(!isProgress);
  };

    const addTaskHandler = (tasks: any) => {  
        setTasks((prevTasks) => [...prevTasks, tasks]);
        setIsAdding(false); 
    };

    const addDonetaskHandler = (tasks:any) => {
      setTaskDone((prevtasks) => [...prevtasks, tasks]);
      setIsDone(false);
    };

    const addProgresstaskHandler = (tasks:any) => {
      setProgress((prevtasks) => [...prevtasks, tasks]);
      setIsProgress(false);
    };

    const deleteTaskHandler = (taskId:any) => {
      setTasks((prevTasks) => {
        const updatedTask = prevTasks.filter(task => task.id !== taskId);
        return updatedTask;
      });
    };

    const deleteProgressTaskHandler = (taskId:any) => {
      setProgress((prevTasks) => {
        const updatedTask = prevTasks.filter(task => task.id !== taskId);
        return updatedTask;
      });
    };

    const deleteDoneTaskHandler = (taskId:any) => {
      setTaskDone((prevTasks) => {
        const updatedTask = prevTasks.filter(task => task.id !== taskId);
        return updatedTask;
      });
    };


    const editTaskTitleHandler = (id: string, newTitle: string) => {
      setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, title: newTitle } : task));
    };
  
    const editTaskContentHandler = (id: string, newContent: string) => {
      setTasks(prevTasks => prevTasks.map(task => task.id === id ? { ...task, content: newContent } : task));
    };

    const editProgressTaskTitleHandler = (id: string, newTitle: string) => {
      setProgress(prevTasks => prevTasks.map(task => task.id === id ? { ...task, title: newTitle } : task));
    };
  
    const editProgressTaskContentHandler = (id: string, newContent: string) => {
      setProgress(prevTasks => prevTasks.map(task => task.id === id ? { ...task, content: newContent } : task));
    };

    const editDoneTaskTitleHandler = (id: string, newTitle: string) => {
      setTaskDone(prevTasks => prevTasks.map(task => task.id === id ? { ...task, title: newTitle } : task));
    };
  
    const editDoneTaskContentHandler = (id: string, newContent: string) => {
      setTaskDone(prevTasks => prevTasks.map(task => task.id === id ? { ...task, content: newContent } : task));
    };

    const onDragend = (result:DropResult) => {
      const {source, destination} = result;
      console.log(result);

      if(!destination) return;

      if(destination.droppableId === source.droppableId && destination.index === source.index) return;

      let add,
      todo = [...tasks],
      done = [...taskDone],
      progress = [...progresstask];

      if(source.droppableId === "TodosList")
      {
        add= todo[source.index];
        todo.splice(source.index,1);
      }
      else if(source.droppableId === "InProgressList"){
        add= progress[source.index];
        progress.splice(source.index,1)
      }
      else{
        add= done[source.index];
        done.splice(source.index,1);
      }

      if(destination.droppableId === "TodosList")
      {
        todo.splice(destination.index, 0, add);
      }
      else if(destination.droppableId === "InProgressList")
      {
        progress.splice(destination.index, 0, add);
      }
      else{
        done.splice(destination.index, 0, add);
      }

      setTaskDone(done);
      setTasks(todo);
      setProgress(progress);
    };


    return(
      <div className="flex justify-center font-mono bg-[#121314] space-x-20 mt-10 px-10">

      <DragDropContext onDragEnd={onDragend}>
      <Droppable droppableId="TodosList" >
        {(provided) => (
           <div className="basis-1/3 bg-[#121314] grow-0 p-4">
           <header className="flex items-center justify-between mb-4">
           <div className="flex items-center">
           <h6 className="text-xl text-white bg-opacity-60 bg-cyan-700 px-1 rounded-md">To Do</h6>
           <p className="text-white px-20">{tasks.length}</p>
           </div>
           <button
             onClick={toggleIsAdding}
             className="text-2xl  rounded-md bg-[#121314] text-white hover:bg-[#121314] focus:outline-none focus:bg-[#121314]"
           >
             +
           </button>
         </header>
        <div 
          ref={provided.innerRef} 
          {...provided.droppableProps}
          className="overflow-y-auto  max-h-[70vh] "
        >
            {tasks.map((task, index) => (
                <Card id={task.id} title={task.title} content={task.content} index={index} ondelete= {deleteTaskHandler} onTitleChange={editTaskTitleHandler} 
                  onContentChange={editTaskContentHandler} />
            ))}
            {isAdding && <Newtask onAddTask={addTaskHandler} />}
            {provided.placeholder}
            </div>
        </div>
      )}
       </Droppable>

       <Droppable droppableId="InProgressList">
          {(provided) => (
            <div className="basis-1/3 bg-[#121314] grow-0 p-4">
              <header className="flex items-center justify-between mb-4">
              <div className="flex items-center">
              <h6 className="text-xl text-white bg-opacity-60 bg-purple-800 rounded-md px-1">In Progress</h6>
              <p className="text-white px-20">{progresstask.length}</p>
              </div>
              <button
                onClick={toggleIsProgress}
                className="text-2xl rounded-md bg-[#121314] text-white text-x1 hover:bg-[#121314] focus:outline-none focus:bg-[#121314]"
              >
                +
              </button>
            </header>
          <div 
            ref={provided.innerRef} 
            {...provided.droppableProps}
            className="overflow-y-auto max-h-[70vh]"
          >
            
            {progresstask.map((task, index) => (
              <Card id={task.id} title={task.title} index={index} content={task.content} ondelete= {deleteProgressTaskHandler} onTitleChange={editProgressTaskTitleHandler} 
              onContentChange={editProgressTaskContentHandler}/>
            ))}
            {isProgress && <Newtask onAddTask={addProgresstaskHandler} />}
            {provided.placeholder}  
            </div>
        </div>
          )}
       </Droppable>

        <Droppable droppableId="DoneList">
          {(provided) => (
          <div className="basis-1/3 bg-[#121314] grow-0 p-4">
            <header className="flex items-center justify-between mb-4">
            <div className="flex items-center">
            <h6 className="text-xl text-white bg-green-700 bg-opacity-60 rounded-md px-1">Done</h6>
            <p className="text-white px-20">{taskDone.length}</p>
            </div>
            <button
              onClick={toggleIsDone}
              className="text-2xl rounded-md bg-[#121314] text-white text-x1 hover:bg-[#121314] focus:outline-none focus:bg-[#121314]"
            >
              +
            </button>
          </header>
          <div 
            ref={provided.innerRef} 
            {...provided.droppableProps}
            className="overflow-y-auto max-h-[70vh]"
          >
            
            {taskDone.map((task, index) => (
              <Card id={task.id} title={task.title} index={index} content={task.content} ondelete= {deleteDoneTaskHandler} onTitleChange={editDoneTaskTitleHandler} 
              onContentChange={editDoneTaskContentHandler}/>
            ))}
            {isDone && <Newtask onAddTask={addDonetaskHandler} />}
            {provided.placeholder}
            </div>
        </div>
          )}
       </Droppable>
       </DragDropContext> 


    </div>
    );
};

export default Column;
