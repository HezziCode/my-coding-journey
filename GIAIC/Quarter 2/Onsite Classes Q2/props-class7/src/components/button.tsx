'use client';

interface Data {
  text: string;      
  className?: string;  
}

import React from 'react';

const popUpButton = function () {
  alert('Hey Guys, Assalam o Alikum!');  // Alert message
};

const Button = function (props: Data) {
  return (
    <div className="flex justify-evenly items-center h-28">
      <button
        onClick={popUpButton}  
        className={`rounded-lg ${props.className || 'bg-blue-500'} text-white font-bold py-2 px-4 hover:bg-blue-700`}
      >
        {props.text} 
      </button>
    </div>
  );
};

export default Button;
