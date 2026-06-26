import React from "react";
import { useStore } from "../store/useStore";

import { useNavigate } from "react-router-dom";
 
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";


import "./Dashboard.css"

const Dashboard = () => {
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
   
   const navigate = useNavigate();
     
        const handleBrowsering = () => {
        navigate("/movies");
        };
   
  return (
   <div className="dashboard-container">

  <div className="dashboard-left">

    <div className="profile-notes-flex">

      <div>

      <div className="user-widget">

    <div className="profile-info">

    <img
      className="profile-image"
      src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782327486/image_14_1_qtguum.png"
      alt="profile"
    />

    <div>
      <div className="profile-details-con">   
     
      <p className="profile-name">{user.name}</p>

      <p className="profile-email">{user.email}</p>

      <h2 className="profile-username">{user.username}</h2>
      
      </div>

      <div className="category-con">
        {categories.map(category => (
          <span className="category" key={category}>
            {category}
          </span>
        ))}
      </div>

    </div>

  </div>

    </div>

        <WeatherWidget />
      </div>

      <div>
        <NotesWidget />
      </div>

    </div>

    <TimerWidget />

  </div>

  <div className="dashboard-right">
      <NewsWidget />
        <div> 
     <button
      className="browsering-btn"
      onClick={handleBrowsering}
      >
      Browse Movies
      </button>
    </div>
  </div>

</div>
  );
};

export default Dashboard;