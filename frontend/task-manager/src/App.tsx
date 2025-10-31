import React from 'react';
import Board from './Components/Board';
import Column from './Components/Column';


function App() {
  return (
    <div>
    <div className = "flex justify-between items-center p-2 text-white mt-5 ">
    <h1 className = "text-3xl font-mono">
      Task Manager
    </h1>
    <div className="flex space-x-4">
    <button className="px-6 py-2 border-2 font-mono border-none hover:text-slate-400">New</button>
    <button className="px-6 py-2 border-2 font-mono border-none hover:text-slate-400 ">Delete</button>
    <button className="px-6 py-2 border-2 font-mono border-none hover:text-slate-400">Share</button>
    </div>
    </div>
    <hr className="h-px my-2 bg-gray-600 border-0 "></hr>
    <Board/>
    <Column />
    </div>
  );  
}

export default App;