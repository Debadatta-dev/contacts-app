import React, { useEffect, useState } from 'react';
import { db } from "../config/firebase";
import { doc, updateDoc } from 'firebase/firestore';
import { toast } from 'react-toastify';

const UpdateContact = ({ isVisible, setIsVisible, contactId, user, contact }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (contact) {
      setName(contact.name || '');
      setEmail(contact.email || '');
    }
  }, [contact]);

  const updateContact = async (id, updatedContact) => {
    try {
      const contactRef = doc(db, "users", user.uid, "contacts", id);
      await updateDoc(contactRef, updatedContact);
      toast.success("Contact Updated");
    } catch (error) {
      console.log("Error updating contact:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateContact(contactId, { name, email });
    setIsVisible(false);
  };

  return (
    <div className='max-sm:rounded-[2.5vw] absolute max-sm:h-[50vw] max-sm:w-[80vw] max-sm:mt-[90vw] bg-[#4c5050]' hidden={!isVisible}>
      <form onSubmit={handleSubmit} className='flex flex-col justify-between max-sm:h-[45vw] max-sm:w-[70vw] max-sm:mx-[5vw] max-sm:mt-[2vw]'>
        <label className='text-[#fff]'>Name</label>
        <input
          type="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='max-sm:w-[70vw] max-sm:border-[0.3vw] max-sm:border-[#fff] max-sm:rounded-[1vw] text-[#fff] max-sm:h-[8vw]'
          required
        />
        <label className='text-[#fff]'>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='max-sm:w-[70vw] max-sm:border-[0.3vw] max-sm:border-[#fff] max-sm:rounded-[1vw] text-[#fff] max-sm:h-[8vw]'
          required
        />
        <div className='flex justify-between max-sm:mt-[2vw]'>
          <button type="button" onClick={() => setIsVisible(false)} className='close-btn bg-[#dc5151] max-sm:h-[8vw] max-sm:px-[2vw] max-sm:rounded-[1.5vw] max-sm:border-[0.3vw] border-[#fff] text-[#ffffff] font-[600]'>
            <p>Close</p>
          </button>
          <button type="submit" className='update-btn bg-[#5892d9] max-sm:h-[8vw] max-sm:px-[2vw] max-sm:rounded-[1.5vw] max-sm:border-[0.3vw] border-[#fff] text-[#ffffff] font-[600]'>
            <p>Update Contact</p>
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateContact;
