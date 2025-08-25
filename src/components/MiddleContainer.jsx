import React from 'react';
import AddContact from './AddContact';

const MiddleContainer = ({
  showAddContact,
  setShowAddContact,
  setShowUpdateContactId,
  filterContacts,
  user
}) => {
  return (
    <div className='flex items-center justify-center bg-[#2a2929] ml-[15px] mr-[15px] mt-[4px] h-[10vh] max-sm:mt-[2vw] max-sm:h-[25vw]'>
      <div id="search-logo" className='flex items-center justify-center bg-[#2a2929] w-[40px] h-[40px] border-l-[2px] border-t-[2px] border-b-[2px] border-[#fff] rounded-tl-[8px] rounded-bl-[8px] max-sm:w-[12vw] max-sm:h-[12vw]'>
        <img src="search-logo.svg" alt="" />
      </div>
      <input
        onChange={filterContacts}
        className='text-[#fff] bg-[#2a2929] h-[40px] w-[250px] border-r-[2px] border-t-[2px] border-b-[2px] border-[#fff] outline-none rounded-br-[8px] rounded-tr-[8px] font-[600] max-sm:h-[12vw] max-sm:w-[60vw]'
        type="search"
        placeholder='Search Contact'
      />
      <AddContact isVisible={showAddContact} setIsVisible={setShowAddContact} user={user} />
      <button onClick={() => {
        setShowUpdateContactId(null);
        setShowAddContact(!showAddContact);
      }} className='max-sm:ml-[3vw]'>
        <img className='max-sm:size-[18vw]' src="add-button-icon.svg" alt="" />
      </button>
    </div>
  );
};

export default MiddleContainer;
