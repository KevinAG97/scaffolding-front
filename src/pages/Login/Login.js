import React, { useState } from "react";
import styles from "./Login.module.scss";
import img from "../../assets/img/logo.svg";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import { IoMdPerson } from "react-icons/io";
import { FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { signin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async () => {
    if (!email | !password) {
      setError("Email e senha obrigatórios");
      return;
    }
    const res = await signin(email, password);
    if (res) {
      setError(res);
      return;
    }
    navigate("/home");
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.boxLogo}>
          <img
            style={{ width: "300px", height: "300px" }}
            src={img}
            alt=""
          ></img>
        </div>
        <div className={styles.boxInputs}>
          <div className={styles.boxInputsInside}>
            <div className={styles.boxInputsContent}>
              <IoMdPerson className={styles.icon} />
              <TextField
                id="outlined-basic"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#FFF",
                    fontFamily: "Arial",
                    fontWeight: "bold",
                    width: "257px",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#a4785c",
                      borderWidth: "2px",
                    },
                    "&.Mui-focused": {
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#a4785c",
                        borderWidth: "3px",
                      },
                    },
                    "&:hover:not(.Mui-focused)": {
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#a4785c",
                      },
                    },
                  },
                  "& .MuiInputLabel-outlined": {
                    color: "#fff",
                    fontWeight: "bold",
                    "&.Mui-focused": {
                      color: "#fff",
                      fontWeight: "bold",
                    },
                  },
                }}
                label="E-mail"
                variant="outlined"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={styles.boxInputsContent}>
              <FaLock className={styles.icon} />
              <TextField
                id="outlined-basic"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "#FFF",
                    fontFamily: "Arial",
                    fontWeight: "bold",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#a4785c",
                      borderWidth: "2px",
                    },
                    "&.Mui-focused": {
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#a4785c",
                        borderWidth: "3px",
                      },
                    },
                    "&:hover:not(.Mui-focused)": {
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#a4785c",
                      },
                    },
                  },
                  "& .MuiInputLabel-outlined": {
                    color: "#fff",
                    fontWeight: "bold",
                    "&.Mui-focused": {
                      color: "#fff",
                      fontWeight: "bold",
                    },
                  },
                }}
                label="Senha"
                type={showPassword ? "text" : "password"}
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <div
                      onClick={togglePasswordVisibility}
                      style={{ cursor: "pointer" }}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </div>
                  ),
                }}
              />
            </div>
            <div className={styles.error_text}>
              <p>{error}</p>
            </div>
            <div>
              <Button
                variant="contained"
                className={styles.Button}
                onClick={handleLogin}
              >
                Entrar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
