import React from "react";
import RestaurantCard from "./RestaurantCard";
import {resList} from "../utils/mockData";

const Body = () => {
    const [listOfRestaurant, setListOfRestaurant] = React.useState(resList);
    return (
        <div className="body">
            <button className="filtered-btn"
            onClick={()=>{
                const filteredList = listOfRestaurant.filter((res)=> res.rating > 4);
                console.log(filteredList);
                setListOfRestaurant(filteredList);
            }}>
                Top Rated Restaurant
            </button>
            <div className="res-container">
                {listOfRestaurant.map((restaurant) => (
                    <RestaurantCard key={restaurant.id} resData={restaurant} />
                ))}
            </div>
        </div>
    );
};

export default Body;