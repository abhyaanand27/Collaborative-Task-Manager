import React, { useState,useEffect, useRef } from 'react';

type InputProps = {
  onSaveTaskData: Function;
};

const Inputfield: React.FC<InputProps> = (props) => {
  const [titlevalue, setTitle] = useState('');
  const [contentvalue, setContent] = useState('');

  const titleHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };

  const contentHandler = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(event.target.value);
  };

  const onSubmitHandler = (event: React.FormEvent) => {
    event.preventDefault();

    const newData = {
      title: titlevalue,
      content: contentvalue,
    };

    props.onSaveTaskData(newData);
    setTitle('');
    setContent('');
  };

  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="w-full bg-zinc-900 rounded-lg p-4 shadow-md font-mono ">
      <form onSubmit={onSubmitHandler}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-white">
            Title
          </label>
          <input
            type="text"
            ref={inputRef}
            id="title"
            className="mt-1 block w-full text-white rounded-md outline-none border-zinc-800 bg-zinc-800 shadow-sm focus:border-zinc-800 focus:ring-slate-600"
            value={titlevalue}
            onChange={titleHandler}
          />
        </div>

        <div className="mb-4">
          <label htmlFor="content" className="block text-sm font-medium text-white">
            Content
          </label>
          <textarea
            id="content"
            className="mt-1 block w-full text-white outline-none bg-zinc-800 rounded-md border-zinc-500 shadow-sm focus:border-gray-500 focus:ring-gray-500"
            value={contentvalue}
            onChange={contentHandler}
          />
        </div>

        <div>
          <button
            type="submit"
            className="px-3 py-1 bg-zinc-800 border border-transparent rounded-md shadow-sm text-base font-medium text-white hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-700">
            Add
          </button>
        </div>
      </form>
    </div>
  );
};

export default Inputfield;
