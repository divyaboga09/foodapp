import React from 'react'
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import './Login.css'; 
//creates login component 
function Login() {
//get functions from useform
  let { register, handleSubmit, reset } = useForm();
//usenavigate navigates to another page
  let navigate = useNavigate();
//functions to handle login form data
  let loginLogics = (loginData) => {
  //get registered users from local storage
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the login data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );
//check whether user is valid
    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      navigate("/veg");//navigate to veg page after successful login

      // Refresh page
      window.location.reload();
    } else {
      //display alert if login details are incorrect
      alert("login Faillllll Please wake up check code");
    }
  };
  return (
    <>
    
      <form className="login-form" onSubmit={handleSubmit(loginLogics)}>
        {/*email input field*/}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />
     {/*password input field*/}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />
   {/*submit button for login*/}
        <button type="submit">Login</button>
      {/*link to registration page*/}
         <p>
          New to FoodMasti? <Link to="/register">Sign Up</Link>
        </p>
      </form>
    </>
  );
}
//export login component
export default Login;




