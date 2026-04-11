import React from "react";

function Card(props) {
  return (
    <div className="card">
      <img
        src="https://plus.unsplash.com/premium_photo-1720904583948-ab6ccb8bc78f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Profile"
      />
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
      <button>View Profile</button>
    </div>
  );
}

export default Card;
