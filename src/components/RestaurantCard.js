import React from "react";

const RestaurantCard = (props) => {
    const { resData } = props;
    const{id, name, cuisines, rating, deliveryTime, offer} = resData;

    return (
        <div className="res-card">
            <img
                className="res-logo"
                alt="restaurant"
                src={resData.image}
            />
            <h3>{name}</h3>
            <h4>{cuisines}</h4>
            <h4>{rating ? `${rating} stars` : 'New Restaurant'}</h4>
            <h4>{deliveryTime}</h4>
            {offer && <h5 className="offer">{offer}</h5>}
        </div>
    );
};

export default RestaurantCard;