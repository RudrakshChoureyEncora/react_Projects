import React, { createContext, useState, useContext } from "react";

// Create a context
const UserContext = createContext();

function UserProvider({ children }) {
  const [user, setUser] = useState({ name: "MindGate", age: 20 });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

function UserProfile() {
  const { user } = useContext(UserContext);

  return (
    <div>
      <h1>User Profile</h1>
      <p>Name..: {user.name}</p>
      <p>Age..: {user.age}</p>
    </div>
  );
}

function ContextHook() {
  return (
    <UserProvider>
      <UserProfile />
    </UserProvider>
  );
}

export default ContextHook;
