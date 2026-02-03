import { useState } from "react";
import { ThreeDots } from "react-loader-spinner";
import Cookies from "js-cookie";
import { replace, useNavigate } from "react-router-dom";
import "./index.css"
const apiStatusProgress = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  failure: "FAILURE",
  success: "SUCCESS",
};

const Login = () => {
  const [username, setName] = useState("");
  const [password, setPassword] = useState("");
  const [apistatus, setapistatus] = useState(apiStatusProgress.initial);
  const [err, seterr] = useState("");
  const navigate = useNavigate();

  const submitToken = (jwtToken) => {
    Cookies.set("jwt_token", jwtToken, { expires: 7 });
    navigate("/", { replace: true });
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();

    const inputValues = {
      username,
      password,
    };

    const options = {
      method: "POST",
      body: JSON.stringify(inputValues),
    };

    try {
      setapistatus(apiStatusProgress.inProgress);
      const response = await fetch("https://apis.ccbp.in/login", options);
      const data = await response.json();
      if (response.ok) {
        submitToken(data.jwt_token);

        console.log(response);
      } else {
        seterr(data.error_msg);
        console.log(data);
        setapistatus(apiStatusProgress.failure);
      }
    } catch (e) {
      console.log("error", e);
      setapistatus(apiStatusProgress.failure);
    }
    setName("");
  };

  const loaderView = () => {
    return (
      <div style={{ textAlign: "center" }}>
        <ThreeDots
          height={50}
          width={50}
          color="#4fa94d"
          secondaryColor="#4fa94d"
          strokeWidth={2}
          strokeWidthSecondary={2}
        />
      </div>
    );
  };

  const successView = () => {
    return (
      <div>
        <h1>Success</h1>
      </div>
    );
  };

  const failureView = () => {
    return (
      <div>
        <h1>Fail to get response</h1>
      </div>
    );
  };
  const onChangeName = (event) => {
    setName(event.target.value);
  };
  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const renderdetails = () => {
    switch (apistatus) {
      case apiStatusProgress.inProgress:
        return loaderView();
      case apiStatusProgress.failure:
        return failureView();
      case apiStatusProgress.success:
        return successView();
      default:
        return null;
    }
  };

  return (
    <div>
    <div className="form-container">
      <form onSubmit={onSubmitForm}>
        <input
          type="text"
          onChange={onChangeName}
          value={username}
          placeholder="Enter Name"
        ></input>
        <input
          type="password"
          onChange={onChangePassword}
          value={password}
          placeholder="Enter password"
        ></input>
        <button type="submit">Submit</button>
      </form>
      {renderdetails()}
      <h1>{err}</h1>
    </div>
    </div>
  );
};

export default Login;