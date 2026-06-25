import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


import CategoryCard from "../components/CategoryCard";
import { useStore } from "../store/useStore";


import "./Categories.css";


const Categories = () => {
 const navigate = useNavigate();


const setCategories = useStore((state) => state.setCategories);

const genres = [
  { 
   name : "Action", 
  color : "#FF5209",
 image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782322751/image_2_2x_ijqhjc.png" 
 },
 { 
   name : "Drama",
     color: "#D7A4FF",
    image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782322840/image_3_1_kzhtam.png"
 },
    { 
    name : "Romance", 
     color : "#148A08",
    image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782322711/image_4_osjogn.png"
},
   {
     name : "Thriller", 
    color :"#84C2FF", 
     image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782316871/image_6_hwtwk2.png" 
    },
   {
   name : "Western", 
    color: " #902500",
     image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782316916/image_7_y1bqvu.png" 
   },
    { 
   name : "Horror",
   color: "#7358FF",
   image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782316966/image_8_yzrtkr.png" 
 },
 { 
    name : "Fantasy",
    color: " #FF4ADE",
    image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782317015/image_9_yroybc.png" 
    },
    {
    name : "Music",
    color: "#E61E32",
   image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782317065/image_10_rsesia.png"
     },
    { 
    name : "Fiction", 
    color: "#6CD061",
    image : "https://res.cloudinary.com/deeks3t4f/image/upload/v1782322926/image_11_xgb8ac.png"
    },
  ];

 const [selectedCategories, setSelectedCategories] = useState([]);


const handleCategoryClick = (category) => {
    if (selectedCategories.includes(category)) {
    setSelectedCategories(
     selectedCategories.filter((item) => item !== category)
    );
   } else {
    setSelectedCategories([...selectedCategories, category]);
   }
  };


const handleContinue = () => {
   setCategories(selectedCategories);
   navigate("/dashboard");
  };


  return (
   <div className="categories-bg">


   <div className="categorie-top-container"> 
    <h3 className="categories-super-heading">Super app</h3>


       <h2 className="categorie-heading"> Choose your entertainment category </h2>
  
     <div className="selected-categories-row">
    {selectedCategories.map((category) => (
    <div className="selected-categorie-container"> 
    <li className="selectedCategorie" key={category}> {category}
    <span className="x"> x </span> </li>
       </div>
    ))}
   </div>


  {selectedCategories.length < 3 && (
    <div className="category-error-container"> 
   <img src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782323024/Vector_xsr8rl.svg" />
   <p className="error-category">Minimum 3 category required</p>
   </div>
  )} 

   </div>


  <div className="categorie-bottom-container"> 
   <div className="categories-grid">
   {genres.map((genre) => (
      
     <CategoryCard
    key={genre.name}
     backgroundColor={genre.color}
      imageUrl={genre.image}
   category={genre.name}
  selected={selectedCategories.includes(genre.name)}
    onClick={handleCategoryClick}
  />    
  ))}
 </div> 

    <div className="next-btn-container"> 
   <button
    className="next-btn"
    disabled={selectedCategories.length < 3}
    onClick={handleContinue}
 >
 Next Page
 </button>
 </div>

 </div>
 
 </div>
 );
};


export default Categories; 