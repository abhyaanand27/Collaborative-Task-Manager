import React, { useState, useEffect, useRef } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import {AiFillEdit, AiFillDelete  } from 'react-icons/ai';

type CardProps = {
  index: number;
  title?: string;
  content?: string;
  id: string;
  ondelete:(id:any) => void;
  onTitleChange: (id: string, newTitle: any) => void;
  onContentChange: (id: string, newContent: any) => void;
};
 

const Card:React.FC<CardProps>= (props) => {
  const [editMode, setEditMode] = useState(false);
  const[editTvalue, setTedit ] = useState(props.title);
  const[editCvalue, setCedit ] = useState(props.content);

  useEffect(() => {
    setTedit(props.title);
    setCedit(props.content);
  }, [props.title, props.content]);

  const deleteHandler = () =>{
    props.ondelete(props.id);
  };

  const handleSave = (e: React.FormEvent, id:string) => {
      e.preventDefault();
      props.onTitleChange(id, editTvalue);
    props.onContentChange(id, editCvalue);
    setEditMode(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent, id: string) => {
    if(e.key === 'Enter') {
      handleSave(e, id);
    }
  };

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, [editMode]);

  return (
    <Draggable draggableId={props.id} index={props.index} key={props.id}>
      {(provided) => (
    <div className="bg-zinc-900 p-2 font-mono px-4 w-full shadow-md mb-4 border border-transparent overflow-hidden min-w-0 "
    ref = {provided.innerRef}
    {...provided.dragHandleProps}
    {...provided.draggableProps}>
      
        <form onSubmit={(e) => handleSave(e,props.id)}>
        <div className="flex items-center justify-between space-x-10 w-full">
            {editMode ? (
              <input
                value={editTvalue}
                ref={inputRef}
                onChange={(e) => setTedit(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e, props.id)}
                className="w-full rounded-md mb-2 bg-zinc-800 outline-none whitespace-normal text-slate-300 break-words"
              />
            ) : (
              <h6 className="text-xl text-slate-300 mb-2 break-words whitespace-normal">{props.title}</h6>
            )}
            <div className="flex items-center space-x-2 text-slate-300">
              <span onClick={() => {if(!editMode){setEditMode(!editMode)}}}><AiFillEdit /></span>
              <span onClick={deleteHandler}><AiFillDelete /></span>
          </div>
        </div>
        
            {editMode ? (
              <textarea
                value={editCvalue}
                onChange={(e) => setCedit(e.target.value)}
                onKeyDown={(e) => handleKeyPress(e, props.id)}
                className="w-full outline-none rounded-md text-slate-300 whitespace-normal break-words bg-zinc-800"
              />
            ) : (
              <p className="text-slate-300 break-words whitespace-normal">{props.content}</p>
            )}

        </form>

      </div>
    )}  
    </Draggable>
  );
};

export default Card;
