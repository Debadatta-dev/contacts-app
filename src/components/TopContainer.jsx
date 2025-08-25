import React from 'react';

const TopContainer = ({ handleLogout }) => {
  return (
    <div className="flex items-center justify-between bg-[#ffffff] h-[10vh] ml-[15px] mr-[15px] mt-[6px] rounded-[10px] px-4 max-sm:h-[20vw] max-sm:ml-[4vw] max-sm:mr-[4vw]">
      <div className="flex items-center gap-1.5">
        <div id="logo">
          <img className="size-[35px] max-sm:size-[10vw]" src="firebase.svg" alt="Logo" />
        </div>
        <div className="text-[#1a1a1a] font-[700] text-[25px] max-sm:text-[6vw]" id="name">
          Contact App
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="text-[#fff] text-base px-3 py-1 rounded-3xl font-[700] hover:underline transition bg-[#e85757]"
        style={{whiteSpace: 'nowrap'}}
      >
        Logout
      </button>
    </div>
  );
};

export default TopContainer;
