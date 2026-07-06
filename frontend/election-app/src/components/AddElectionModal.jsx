import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { UiActions } from "../store/ui-slice";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddElectionModal() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate()

  const closeModal = () => {
    dispatch(UiActions.closeElectionModal());
  };

  const token = useSelector((state) => state?.vote?.currentVoter?.token);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newElection = {
      id: Date.now().toString(),
      title,
      description,
      thumbnail: thumbnail ? URL.createObjectURL(thumbnail) : ""
    };

    console.log("New Election:", newElection);

    // TODO: Dispatch action or update elections state

    // Reset form
    setTitle("");
    setDescription("");
    setThumbnail(null);

    closeModal();
  };

  const createElection = async (e) => {
    e.preventDefault()
    try {
      const electionData = new FormData()
      electionData.set('title', title)
      electionData.set('description', description)
      electionData.set('thumbnail', thumbnail)

      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/elections`, electionData, 
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      )
      closeModal()

      navigate(0)

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className="modal">
      <div className="modal__content">
        <header className="modal__header">
          <h4>Create New Election</h4>
          <button className="modal__close" onClick={closeModal}>
            <IoMdClose />
          </button>
        </header>

        <form onSubmit={createElection}>
          <div>
            <h6>Election Title:</h6>
            <input
              type="text"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div>
            <h6>Election Description:</h6>
            <input
              type="text"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div>
            <h6>Election Thumbnail:</h6>
            <input
              type="file"
              name="thumbnail"
              accept="image/png, image/jpg, image/jpeg, image/webp, image/avif"
              onChange={(e) => setThumbnail(e.target.files[0])}
              required
            />
          </div>

          <button className="btn primary" type="submit">
            Add Election
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddElectionModal;
