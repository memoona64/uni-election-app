import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UiActions } from "../store/ui-slice";
import axios from "axios";
import { voteActions } from "../store/vote-slice";
import { useNavigate } from "react-router-dom";

function ConfirmVote({ selectedElection }) {
  const [modalCandidate, setModalCandidate] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const closeCandidateModal = () => {
    dispatch(UiActions.closeVoteCandidateModal());
  };

  // get selected candidate id form redux store

  const selectedVoteCandidate = useSelector(
    (state) => state.vote.selectedVoteCandidate
  );
  const token = useSelector((state) => state?.vote?.currentVoter?.token);
  const currentVoter = useSelector(
    (state) => state?.vote?.currentVoter?.currentVoter
  );

  //get the scandidate to be voted for

  const fetchCandidate = async () => {
    try {
      const response = await axios.get(
        `${
          import.meta.env.VITE_REACT_APP_API_URL
        }/candidate/${selectedVoteCandidate}`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      setModalCandidate(await response.data);
    } catch (error) {
      if (error.response) {
        console.error(
          "Server responded with error:",
          error.response.status,
          error.response.data
        );
      } else if (error.request) {
        console.error("No response received:", error.request);
      } else {
        console.error("Error setting up request:", error.message);
      }
    }
  };

  //confirm vote for selected candidate

  const confirmVote = async () => {
    try {
      const response = await axios.patch(
        `${
          import.meta.env.VITE_REACT_APP_API_URL
        }/candidate/${selectedVoteCandidate}`,
        { selectedElection },
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      const voteResult = await response.data;
      dispatch(
        voteActions.changeCurrentVoter({
          ...currentVoter,
          votedElections: voteResult,
        })
      );
      navigate("/congrats");

    } catch (error) {
        console.log(error)
    }


    closeCandidateModal()
  };

  useEffect(() => {
    fetchCandidate();
  }, []);

  return (
    <section className="modal">
      <div className="modal__content confirm__vote-content">
        <h5>Please confirm your vote</h5>
        <div className="confirm__vote-img">
          <img src={modalCandidate.image} alt={modalCandidate.fullname} />
        </div>
        <h2>
          {modalCandidate?.fullname?.length > 17
            ? modalCandidate?.fullName.substring(0, 17) + "..."
            : modalCandidate?.fullName}
        </h2>
        <p>
          {modalCandidate?.motto?.length > 45
            ? modalCandidate?.motto.substring(0, 45) + "..."
            : modalCandidate?.motto}
        </p>
        <div className="confirm__vote-cta">
          <button className="btn" onClick={closeCandidateModal}>
            Cancle
          </button>
          <button className="btn primary" onClick={confirmVote}>
            Confirm
          </button>
        </div>
      </div>
    </section>
  );
}

export default ConfirmVote;
