import React from 'react'
import { useForm } from "react-hook-form"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "../index.css" // 👈 same stylesheet

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()

  function handleesubmit(data) {
    console.log("Submitting the data", data.username)
    axios.post("http://127.0.0.1:8082/loginuser/", {
      username: data.username,
      password_hash: data.password
    }).then((response) => {
      navigate("/getalldata/")
    }).catch((error)=>{
      alert(error)
    })
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(handleesubmit)} className="login-form">
        <h2 className="form-title">Login</h2>

        <div className="form-group">
          <label>Username:</label>
          <input
            {...register("username", { required: true, minLength: 5 })}
            className="form-input"
          />
          {errors.username && (
            <p className="error-text">Username must be at least 5 characters</p>
          )}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            {...register("password", { required: true })}
            className="form-input"
          />
          {errors.password && (
            <p className="error-text">Password is required</p>
          )}
        </div>

        <input type="submit" value="Login" className="submit-btn" />
      </form>
    </div>
  )
}

export default Login
