import React, { useEffect, useState } from 'react';
import TopContainer from './TopContainer';
import MiddleContainer from './MiddleContainer';
import BottomContainer from './BottomContainer';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

const MainContainer = ({ contacts, setContacts, user, handleLogout }) => {
  const [showAddContact, setShowAddContact] = useState(false);
  const [showUpdateContactId, setShowUpdateContactId] = useState(null);

  useEffect(() => {
    if (!user) {
      setContacts([]);
      return;
    }
    const contactRef = collection(db, "users", user.uid, "contacts");
    const unsubscribe = onSnapshot(
      contactRef,
      (snapshot) => {
        const contactLists = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setContacts(contactLists);
      },
      (error) => {
        console.error("Error fetching contacts:", error);
      }
    );
    return () => unsubscribe();
  }, [user, setContacts]);

  const filterContacts = (e) => {
    const value = e.target.value;
    if (!user) return;

    const contactRef = collection(db, "users", user.uid, "contacts");
    const unsubscribe = onSnapshot(
      contactRef,
      (snapshot) => {
        const contactLists = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        const filteredContacts = contactLists.filter(contact =>
          contact.name?.toLowerCase().includes(value.toLowerCase())
        );
        setContacts(filteredContacts);
      },
      (error) => {
        console.error("Error filtering contacts:", error);
      }
    );

    // Unsubscribe immediately after filter — this triggers a new subscription on next filter
    unsubscribe();
  };

  return (
    <div className='bg-[#2a2929] h-[100vh] max-sm:w-[100vw]'>
      <TopContainer handleLogout={handleLogout} />
      <MiddleContainer
        showAddContact={showAddContact}
        setShowAddContact={setShowAddContact}
        setShowUpdateContactId={setShowUpdateContactId}
        filterContacts={filterContacts}
        user={user}
      />
      <div>
        {contacts && contacts.length > 0 ? (
          contacts.map((contact) => (
            <BottomContainer
              key={contact.id}
              contact={contact}
              setShowAddContact={setShowAddContact}
              showUpdateContactId={showUpdateContactId}
              setShowUpdateContactId={setShowUpdateContactId}
              user={user}
            />
          ))
        ) : (
          <BottomContainer
            contact={null}
            setShowAddContact={setShowAddContact}
            showUpdateContactId={showUpdateContactId}
            setShowUpdateContactId={setShowUpdateContactId}
            user={user}
          />
        )}
      </div>
    </div>
  );
};

export default MainContainer;
