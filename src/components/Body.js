import React from "react"
import RestaurantCard from "./RestaurantCard";
import resList from '../utils/mockData'
import Shimmer from "./Shimmer";
import { useState, useEffect } from 'react';

const Body = () => {
  
  // Local State variable - local to that component //
  const [listOfRestaurent, setListOfRestaurent] = useState([]);
  const [searchText,setSearchText] = useState('');

  useEffect(() => {
    fatchData();
  }, []);
  
  const fatchData = async () => {
    const apiData = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=23.168867&lng=77.43667&collection=83633&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null");
    const json = await apiData.json();
    // console.log('come from api==>', json.data?.cards?.[3]?.card?.card?.info);
    const restaurantArray = json.data.cards.filter(res => res.card?.card?.["@type"]?.includes("Restaurant")).map(res => res.card.card.info);
    setListOfRestaurent(restaurantArray);
  }
  return listOfRestaurent.length === 0 ? <Shimmer /> : (
    <>
      <div className="body">
        <div className="filter">
          <input 
          className="search-box"  
          value={searchText}
          onChange={(e)=>{setSearchText(e.target.value)}}
          />

          <button 
           onClick={()=>{
           const updatedResArr =listOfRestaurent.filter((res)=>res.sla);
           console.log(updatedResArr);
           
             setListOfRestaurent(updatedResArr);
            }}>search</button>
          <button
            className="filter-btn"
            onClick={() => {
              const updatedList = listOfRestaurent.filter((res) => res.avgRating > 4)
              setListOfRestaurent(updatedList)
            }}
          >
            Search Top Restaurant</button>
        </div>
        <div className="res-container">
          {
            listOfRestaurent.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id || `restaurant-${index}`}
                resData={restaurant}
              />
            ))
          }
        </div>
      </div>
    </>
  )
};

export default Body;

