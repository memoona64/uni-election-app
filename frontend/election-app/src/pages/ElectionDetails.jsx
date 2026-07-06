import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IoAddOutline } from "react-icons/io5";
import ElectionCandidate from "../components/ElectionCandidate";
import { UiActions } from "../store/ui-slice";
import AddCandidateModal from "../components/AddCandidateModal";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { voteActions } from "../store/vote-slice";

function ElectionDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [election, setElection] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [voters, setVoters] = useState([]);
  const navigate = useNavigate()

  const addCandidateModalShowing = useSelector(
    (state) => state.ui.addCandidateModalShowing
  );
  const token = useSelector((state) => state?.vote?.currentVoter?.token);
  const isAdmin = useSelector((state) => state?.vote?.currentVoter?.isAdmin);

  const getElection = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections/${id}`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );

      setElection(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCandidates = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections/${id}/candidates`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      setCandidates(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getVoter = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections/${id}/voters`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      setVoters(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteElection = async () => {
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_REACT_APP_API_URL}/elections/${id}`,
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );

      navigate('/elections')

    } catch (error) {
      console.log(error);
    }
  };

  const openModal = () => {
    dispatch(UiActions.openAddCandidateModal());
    dispatch(voteActions.changeAddCandidateElectionId(id))
  };

  useEffect(() => {
    getElection();
    getCandidates();
    getVoter();
  }, []);

  return (
    <>
      <section className="electionDetails">
        <div className="container electionDetails__container">
          <h2>{election.title}</h2>
          <p>{election.description}</p>
          <div className="electionDetails__image">
            <img src={election.thumbnail} alt={election.title} />
          </div>

          <menu className="electionDetails__candidates">
            {candidates.map((candidate) => (
              <ElectionCandidate key={candidate._id} {...candidate} />
            ))}
            {isAdmin && (
              <button className="add__candidate-btn" onClick={openModal}>
                <IoAddOutline />
              </button>
            )}
          </menu>

          <menu className="voters">
            <h2>Voters</h2>
            <table className="voters__table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email Address</th>
                  <th>Time</th>
                </tr>
              </thead>

              <tbody>
                {voters.map((voter, index) => (
                  <tr key={voter._id}>
                    <td>
                      <h5>{voter.fullName}</h5>{" "}
                    </td>
                    <td>{voter.email}</td>
                    <td>{voter.createdAt}</td>{" "}
                    {/* Replace with actual time if available */}
                  </tr>
                ))}
              </tbody>
            </table>
          </menu>

          {isAdmin && (
            <button className="btn danger full" onClick={deleteElection}>
              {" "}
              Delete Election{" "}
            </button>
          )}
        </div>
      </section>

      {addCandidateModalShowing && <AddCandidateModal />}
    </>
  );
}

export default ElectionDetails;
