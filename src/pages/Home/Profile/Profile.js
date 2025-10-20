import React, { useEffect, useState } from "react";
import styles from "./Profile.module.scss";
import { Button } from "@mui/material";
import axios from "axios";
import img from "../../../assets/img/no_image.jpg";

const API_URL = process.env.REACT_APP_API_URL;

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [userData, setUserData] = useState({});

  useEffect(() => {
    const run = async () => {
      const response = await axios.get(`${API_URL}/users`, {
        headers: { authorization: `Bearer ${user.access}` },
      });
      setUserData(response.data.results[0]);
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.profile_container}>
      <div>
        <img
          src={userData.photo ?? img}
          alt="Profile"
          className={styles.profile_image}
        />
      </div>
      <div>
        <p className={styles.profile_description}>
          Nome: {userData.first_name + " " + userData.last_name}
        </p>
        <p className={styles.profile_description}>Email: {userData.email}</p>
      </div>
      <div className={styles.button_container}>
        <Button
          variant="contained"
          color="error"
          onClick={() => {
            localStorage.removeItem("user");
            window.location.reload();
          }}
        >
          Sair
        </Button>
      </div>
    </div>
  );
};

export default Profile;
