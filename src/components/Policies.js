import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "./Navbar";

function Policies() {
  const [policies, setPolicies] = useState([]);

  useEffect(() => {
    API.get("/policies")
      .then(res => setPolicies(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Policies</h2>
      {policies.map(p => (
        <div key={p.id}>
          <p>{p.name} - ₹{p.premium} - ₹{p.coverage}</p>
        </div>
      ))}
    </div>
  );
}

export default Policies;