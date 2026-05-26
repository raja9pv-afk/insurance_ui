import { useState } from "react";
import API from "../api";
import Navbar from "./Navbar";

function Claims() {
  const [claim, setClaim] = useState({
    userId: "",
    policyId: ""
  });

  const createClaim = async (e) => {
    e.preventDefault();

    const res = await API.post("/claims", claim);
    alert("Status: " + res.data.status);
  };

  return (
    <div>
      <Navbar />
      <h2>Create Claim</h2>

      <form onSubmit={createClaim}>
        <input placeholder="User ID" onChange={(e) => setClaim({...claim, userId: e.target.value})} />
        <input placeholder="Policy ID" onChange={(e) => setClaim({...claim, policyId: e.target.value})} />
        <button>Submit Claim</button>
      </form>
    </div>
  );
}

export default Claims;