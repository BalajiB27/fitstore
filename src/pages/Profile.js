import React from "react";
import { useUser } from "../context/UserContext";

function Profile() {
  const { user } = useUser();

  return (
    <div>
      <h2>Profile 👤</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Bio:</b> {user.bio}</p>
    </div>
  );
}

export default Profile;
