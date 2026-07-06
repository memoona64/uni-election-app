import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";



const Register = () => {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    password: "",
    password2: "",
  });

  const [error, setError] = useState("");

  const navigate = useNavigate();

  const changeInputHandler = (e) => {
    setUserData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // console.log(`${import.meta.env.VITE_REACT_APP_API_URL}`);

  const registerVoter = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/voters/register`,
        userData
      );
      navigate("/");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || err.response.data || "server error");
      }else if(err.request){
        setError("check backend")
      }else{
        setError(err.message || "unexpected error")
      }
    }
  };

  return (
    <section className="register">
      <div className="container register__container">
        <h2>Sign Up</h2>
        <form onSubmit={registerVoter}>
          {error && <p className="form__error-message">{error}</p>}

          <input
            onChange={changeInputHandler}
            value={userData.fullName}
            type="text"
            name="fullName"
            placeholder="Full Name"
            autoComplete="on"
            autoFocus
          />
          <input
            onChange={changeInputHandler}
            value={userData.email}
            type="email"
            name="email"
            placeholder="Email Address"
            autoComplete="on"
          />
          <input
            onChange={changeInputHandler}
            value={userData.password}
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="off"
          />
          <input
            onChange={changeInputHandler}
            value={userData.password2}
            type="password"
            name="password2"
            placeholder="Confirm Password"
            autoComplete="off"
          />

          <p>
            Already have an account? <Link to="/">Sign in</Link>
          </p>

          <button className="btn">Register</button>
        </form>
      </div>
    </section>
  );
};

export default Register;
