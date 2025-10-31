import React, { useEffect, useState } from "react";

const Board:React.FC = (props) => {
    const[BoardTitle, setTitle]  = useState("Task-list");

    useEffect(() => {
        setTitle(BoardTitle);
      }, [BoardTitle]);    
    
    
    return(
        <>
        <header className="flex justify-between items-center p-6 #121314 text-white mt-4 ">
        <input
        className=" bg-[#121314] underline font-semibold text-white flex-grow mr-30 text-2xl outline-none font-mono"
        type="text"
        value ={BoardTitle}
        onChange={(e) => setTitle(e.target.value)} />
        </header>
        </>
    );
};

export default Board;
