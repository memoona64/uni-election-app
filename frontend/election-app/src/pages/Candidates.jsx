import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Candidate from "../components/Candidate";
import ConfirmVote from "../components/ConfirmVote";
import { useSelector } from "react-redux";
import axios from "axios";

function Candidates() {
  const { id: selectedElection } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [canVote, setCanVote] = useState(true);

  const voteCandidateModalShowing = useSelector(
    (state) => state.ui.voteCandidateModalShowing
  );

  const token = useSelector((state) => state?.vote?.currentVoter?.token);
  const voterId = useSelector((state) => state?.vote?.currentVoter?.id);
  const getCandidates = async () => {
    try {
      const response = await axios.get(
        `${
          import.meta.env.VITE_REACT_APP_API_URL
        }/elections/${selectedElection}/candidates`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      setCandidates(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  //check if user voter has already voterd
  const getVoter = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/voters/${voterId}`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );

      const votedElections = await response.data.votedElections;
      if(votedElections.includes(selectedElection)){
        setCanVote(false)
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCandidates();
    getVoter()
  }, []);

  return (
    <>
      <section className="candidates">
        {!canVote ? (
          <header className="candidates__header">
            <h1>Already Voted</h1>
            <p>
              You are only permitted to vote once in this election. Please vote
              in another election or sign out.
            </p>
          </header>
        ) : (
          <>
            {candidates.length > 0 ? (
              <header className="candidates__header">
                <h1>Vote your candidate</h1>
                <p>
                  These are the Candidates for the selected election. Please
                  vote once and wisely, because you won't be allowed to vote in
                  this election again.
                </p>
              </header>
            ) : (
              <header className="candidates__header">
                <h1>Inactive Election</h1>
                <p>There are no candidates found for this election.</p>
              </header>
            )}

            <div className="container candidates__container">
              {candidates.map((candidate) => (
                <Candidate key={candidate.id || candidate._id} {...candidate} />
              ))}
            </div>
          </>
        )}
      </section>

    {voteCandidateModalShowing && <ConfirmVote selectedElection={selectedElection} />}
    </>
  );
}

export default Candidates;
