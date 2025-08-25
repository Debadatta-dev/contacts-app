import React from 'react';
import UpdateContact from './UpdateContact';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { toast } from 'react-toastify';

const BottomContainer = ({ contact, setShowAddContact, showUpdateContactId, setShowUpdateContactId, user }) => {
  const deleteContact = async (id) => {
    try {
      await deleteDoc(doc(db, "users", user.uid, "contacts", id));
      toast.success("Contact Deleted");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className='bg-[#2a2929] ml-[15px] mr-[15px] max-sm:ml-[4vw] max-sm:mr-[4vw]'>
      {/* No Contacts Found */}
      <div hidden={!!contact} className='h-[calc(100vh-170px)] bg-[#2a2929] flex items-center justify-center gap-3.5 text-[#fff] font-[600]'>
        <img src="NoContacts.png" alt="" />
        <p>No Contacts Found</p>
      </div>

      {/* Contact Card */}
      {contact && (
        <div key={contact.id} className='flex items-center justify-around max-sm:rounded-[3vw] rounded-[1vw] gap-1 max-sm:h-[18vw] bg-[#ffe1e1] mt-[2vw]'>
          <img className='max-sm:size-[14vw]' src="contacts-icon.svg" alt="" />
          <div className='max-sm:w-[50vw] wrap-anywhere'>
            <p className='max-sm:text-[5vw] font-[600]'>{contact.name}</p>
            <p className='max-sm:text-[3.5vw] font-[500]'>{contact.email}</p>
          </div>

          <UpdateContact
            isVisible={showUpdateContactId === contact.id}
            setIsVisible={setShowUpdateContactId}
            contactId={contact.id}
            user={user}
            contact={contact}
          />
          <button onClick={() => {
            setShowAddContact(false);
            setShowUpdateContactId(showUpdateContactId === contact.id ? null : contact.id);
          }}>
            <img className='max-sm:size-[10vw]' src="edit-contacts.svg" alt="" />
          </button>
          <button onClick={() => deleteContact(contact.id)}>
            <img className='max-sm:size-[10vw]' src="delete-icon.svg" alt="" />
          </button>
        </div>
      )}
    </div>
  );
};

export default BottomContainer;
