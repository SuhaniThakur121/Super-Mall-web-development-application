import React, { useEffect, useState } from "react";
import axios from "axios";

function SuperMallShopList() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/shops")  // backend API
      .then(res => setShops(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      {shops.map(shop => (
        <p key={shop._id}>{shop.name} - {shop.category} (Floor {shop.floor})</p>
      ))}
    </div>
  );
}

export default SuperMallShopList;
