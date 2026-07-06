import React, { useEffect, useState } from "react";
import CandidateRating from "./CandidateRaiting";
import { Link } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import Loader from "./Loader";

function ResultElection({ _id: id, thumbnail, title }) {
  const [electionCandidates, setElectionCandidates] = useState([]);
  const [totalVotes, setTotalVotes] = useState(0);
  const token = useSelector((state) => state?.vote?.currentVoter?.token);
  const [isLoading, setIsLoading] = useState(false);

  const getCandidates = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections/${id}/candidates`,
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const candidates = response.data;
      setElectionCandidates(candidates);

      //calculate the total votes in each election
      for (let i = 0; i < candidates.length; i++) {
        setTotalVotes((prevState) => (prevState += candidates[i].voteCount));
      }
    } catch (err) {
      console.error("Error fetching candidates:", err);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (token) {
      getCandidates();
    }
  }, [token, id]);

  // useEffect(() => {
  //   if (electionCandidates.length > 0) {
  //     const total = electionCandidates.reduce(
  //       (sum, candidate) => sum + (candidate.votes || 0),
  //       0
  //     );
  //     setTotalVotes(total);
  //   }
  // }, [electionCandidates]);

  return (
    <>
    {isLoading && <Loader/>}
      <article className="result">
        <header className="result__header">
          <h1 className="result__heading">{title}</h1>
          <div className="result__header-image">
            <img src={thumbnail} alt={title} />
          </div>
        </header>
        <ul className="result__list">
          {electionCandidates.map((candidate) => (
            <CandidateRating
              key={candidate.id || candidate._id}
              {...candidate}
              totalVotes={totalVotes}
            />
          ))}
        </ul>
        <Link to={`/elections/${id}/candidates`} className="btn full primary">
          Enter Election
        </Link>
      </article>
    </>
  );
}

export default ResultElection;
