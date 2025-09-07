import { RES_IMG } from "../utils/constants";
const RestaurantCard = (props) => {

  const { resData } = props;
  const {
    name, avgRating, cuisines
    , costForTwo, sla, cloudinaryImageId
  } = resData || {};
  // console.log(name,avgRating,cuisines,sla,cloudinaryImageId);
  const deliveryTime = sla?.deliveryTime;
  return (
    <div className="res-card" style={{ backgroundColor: '#f0f0f0' }}>
      <img className="res-logo" src={RES_IMG + cloudinaryImageId} />
      <h3>{name}</h3>
      <h4>{cuisines?.join(' , ')}</h4>
      <h4>{avgRating} Star</h4>
      <h4>{deliveryTime} Minute</h4>
    </div>
  )

  // return (
  //   <div className="res-card" style={{ backgroundColor: '#f0f0f0' }}>
  //     {
  //       resData.map(({ name,cuisines, cloudinaryImageId,avgRating,deliveryTime,id}) => (
  //         <>
  //          <div key={id}>
  //           <img className="res-logo" src={RES_IMG + cloudinaryImageId} />
  //           <h3>{name}</h3>
  //           <h4>{cuisines?.join(' , ')}</h4>
  //           <h4>{avgRating} Star</h4>
  //           <h4>{deliveryTime} Minute</h4>
  //           </div>
  //         </>
  //       ))
  //     }
  //   </div>
  // )
}

export default RestaurantCard;