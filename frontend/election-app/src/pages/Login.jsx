import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {useDispatch} from 'react-redux'
import { voteActions } from "../store/vote-slice";

function Login() {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    password: "",
    password2: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();


const dispatch = useDispatch()
  //function to chnge our controlled input
  const changeInputHandler = (e) => {
    setUserData((prevStage) => {
      return { ...prevStage, [e.target.name]: e.target.value };
    });
  };

  const loginVoter = async (e) => {
    e.preventDefault();
    try {

      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/voters/login`, userData)
      const newVoter = await response.data;

      //save new voter in local storage and update in redux store

      localStorage.setItem("currentUser", JSON.stringify(newVoter)) // ✅ PascalCase to match vote-slice

      dispatch(voteActions.changeCurrentVoter(newVoter))
      navigate("/results")


    } catch (err) {
      if (err.response) {
        setError(
          err.response.data.message || err.response.data || "server error"
        );
      } else if (err.request) {
        setError("check backend");
      } else {
        setError(err.message || "unexpected error");
      }
    }
  };

  return (
    <section className="register">
      <div className="container register__container">
        <h2>Sign in</h2>
        <form onSubmit={loginVoter}>
          {error && (
            <p className="form__error-message">{error}</p>
          )}
          <input
            onChange={changeInputHandler}
            type="email"
            name="email"
            placeholder="Email Address"
            autoComplete="true"
            
            autoFocus
          />
          <input
            onChange={changeInputHandler}
            type="password"
            name="password"
            placeholder="password"
            autoComplete="true"
            
          />
          <p>
            Don't have an account? <Link to="/register">Sign up</Link>
          </p>

          <button className="btn">Login</button>
        </form>
      </div>
    </section>
  );
}

export default Login;
