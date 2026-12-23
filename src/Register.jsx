
import React from "react";
import { useForm } from "react-hook-form";
import './Register.css';

//creates reg component
function Register() {

  //gets form func from useform
  const { register, handleSubmit, reset } = useForm();

  //func to execute when registartion form is submitted
  let registerLogics = (userdata) => {

    // get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    //add the users to exisintg array
    users.push(userdata);

    //set the data to localstorge.
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    reset();
  };

  return (
    <>
      <form
        className="register-form"
        onSubmit={handleSubmit(registerLogics)}
      >

        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />

        <button type="submit">Register</button>

      </form>
    </>
  );
}

//exports reg component
export default Register;
