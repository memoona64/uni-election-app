import React, { useEffect, useState } from "react";
import ResultElection from "../components/ResultElection";
import axios from "axios";
import { useSelector } from "react-redux";

function Results() {
  const [elections, setElections] = useState([]);

  // Get token from Redux state
  const token = useSelector((state) => state?.vote?.currentVoter?.token);

  const getElections = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections`,
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const elections = await response.data;
      setElections(elections);
    } catch (err) {
      console.error("Error fetching elections:", err);
    }
  };
    useEffect(() =>{
    if(token){
      getElections();
    }
  },[token])


  return (
    <section className="results">
      <div className="container result__container">
        {elections.map((election) => (
          <ResultElection key={election._id} {...election} />
        ))}
      </div>
    </section>
  );
}

export default Results;
