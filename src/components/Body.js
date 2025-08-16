import React from "react"
import RestaurantCard from "./RestaurantCard";
import resList from "../utils/mockData";
import {useState} from 'react';

const Body = () => {

  // Local State variable - local to that component //
  const [listOfRestaurent,setListOfRestaurent] = useState(resList);


  let listOfRes = [
    {
      data: {
        type: 'F',
        id: '121603',
        name: 'Kannur Food Point',
        uuid: '51983905-e698-4e31-b0d7-e376eca56320',
        city: '1',
        area: 'Tavarekere',
        totalRatingsString: '10000+ ratings',
        cloudinaryImageId: 'bmwn4n4bn6n1tcpc8x2h',
        cuisines: ['Kerala', 'Chinese'],
        tags: [],
        costForTwo: 30000,
        costForTwoString: '₹300 FOR TWO',
        deliveryTime: 24,
        minDeliveryTime: 24,
        maxDeliveryTime: 24,
        slaString: '24 MINS',
        lastMileTravel: 3,
        promoted: true,
        avgRating: '3.9',
        totalRatings: 10000,
        new: false,
      },
    },

    {
      data: {
        type: 'F',
        id: '121604',
        name: 'KFC',
        uuid: '51983905-e698-4e31-b0d7-e376eca56320',
        city: '1',
        area: 'Tavarekere',
        totalRatingsString: '10000+ ratings',
        cloudinaryImageId: 'bmwn4n4bn6n1tcpc8x2h',
        cuisines: ['Kerala', 'Chinese'],
        tags: [],
        costForTwo: 30000,
        costForTwoString: '₹300 FOR TWO',
        deliveryTime: 24,
        minDeliveryTime: 24,
        maxDeliveryTime: 24,
        slaString: '24 MINS',
        lastMileTravel: 3,
        promoted: true,
        avgRating: '4.1',
        totalRatings: 10000,
        new: false,
      },
    },

    {
        data: {
        type: 'F',
        id: '121605',
        name: 'MKD',
        uuid: '51983905-e698-4e31-b0d7-e376eca56320',
        city: '1',
        area: 'Tavarekere',
        totalRatingsString: '10000+ ratings',
        cloudinaryImageId: 'bmwn4n4bn6n1tcpc8x2h',
        cuisines: ['Kerala', 'Chinese'],
        tags: [],
        costForTwo: 30000,
        costForTwoString: '₹300 FOR TWO',
        deliveryTime: 24,
        minDeliveryTime: 24,
        maxDeliveryTime: 24,
        slaString: '24 MINS',
        lastMileTravel: 3,
        promoted: true,
        avgRating: '4.3',
        totalRatings: 10000,
        new: false,
      },
    },
  ];


  return (
    <>
      <div className="body">
        <div className="filter">
          <button
            className="filter-btn"
            onClick={() => { const updatedList = listOfRestaurent.filter((res)=>res.data.avgRating > 4)
              setListOfRestaurent(updatedList)
            }} 

          >
            Search Top Restaurant</button>
        </div>
        <div className="res-container">
          {
            listOfRestaurent.map((restaurant) => (
              <RestaurantCard key={restaurant.data.id} resData={restaurant} />
            ))
          }
        </div>
      </div>
    </>
  )
};

export default Body;

