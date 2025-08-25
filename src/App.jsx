import React, { useEffect, useState } from 'react';
import MainContainer from './components/MainContainer';
import { db, auth } from './config/firebase';
import Auth from './components/Auth';
import { ToastContainer } from 'react-toastify';
import { onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      // Optional: after login, add or update user profile to Firestore
      if (currentUser) {
        await addOrUpdateUserProfile(currentUser);
      }
    });
    return () => unsub();
  }, []);

  // Optional: Call this to create or update user document in Firestore without duplicates
  const addOrUpdateUserProfile = async (user) => {
    try {
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || "",
        lastLogin: new Date()
      }, { merge: true }); // merge to update existing document without overwriting
    } catch (error) {
      console.error("Error saving user profile:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (!user) return <Auth setUser={setUser} />;

  return (
    <div className='flex justify-center max-w-[430px] mx-auto'>
      <MainContainer
        contacts={contacts}
        setContacts={setContacts}
        user={user}
        handleLogout={handleLogout}
      />
      <ToastContainer position='bottom-center' />
    </div>
  );
};

export default App;
