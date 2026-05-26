import API from "./api";

const getPolicies = async () => {
  try {
    const res = await API.get("/policies");
    console.log(res.data);
  } catch (err) {
    console.error("Unauthorized or error", err);
  }
};