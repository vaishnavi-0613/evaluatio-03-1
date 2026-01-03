import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Update() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = JSON.parse(localStorage.getItem("restaurants"));
  const restaurant = data.find(r => r.id === Number(id));
  const [name, setName] = useState(restaurant.name);

  const update = () => {
    restaurant.name = name;
    localStorage.setItem("restaurants", JSON.stringify(data));
    navigate("/admin");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Update Restaurant</h2>
      <input value={name} onChange={e => setName(e.target.value)} />
      <button onClick={update}>Update</button>
    </div>
  );
}
