import React from "react";
import "./CategoryCard.css"


const CategoryCard = ({ backgroundColor, category, imageUrl , selected, onClick }) => {
 return (
    <div style={{backgroundColor:backgroundColor}}
        className={`category-card ${selected ? "selected" : ""}`} 
    onClick={() => onClick(category)}
    >
    <p className="category-para">{category}</p>
 <img className="category-image" src={imageUrl} alt={category}/> 
 
 </div>
 );
};


export default CategoryCard;
