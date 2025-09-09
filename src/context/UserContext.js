import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user] = useState({
    name: "Balaji 🕺",
    email: "balaji@example.com",
    bio: "ECE student | Front End Developer 🚀 | Future Placement King 👑",
  });

  return (
    <UserContext.Provider value={{ user }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
