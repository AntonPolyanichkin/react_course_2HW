import React, { useState } from "react";
import Smile from "./Smile";
import WarningMessege from "./WarningMessege";
import styles from "./styles/CheckUser.module.scss";
const users = [
  {
    login: "admin",
    password: "12345",
  },
  {
    login: "Іван",
    password: "qwerty",
  },
  {
    login: "Maria",
    password: "pass123",
  },
];

const emptyUserObj = {
  login: "",
  password: "",
};
function CheckUser() {
  const [user, setUser] = useState(emptyUserObj);
  const [result, setResult] = useState("");

  function onChangeUserInfo(e) {
    const { name, value } = e.target;
    setUser((prevInfo) => ({
      ...prevInfo,
      [name]: value,
    }));

    setResult("");
  }

  function checkUser(e) {
    const checkResult = users.find((el) => el.login === user.login && el.password === user.password);
    if (checkResult) {
      setResult(<Smile curState="block" />);
    } else if (user.login.toLowerCase() === "іван") {
      setResult(<WarningMessege style={styles["ivan-login"]} />);
      
    } else {
      setResult(<WarningMessege style={styles.error} />);
    }
  }
  console.log(user);
  return (
    <section className={styles["user-check"]}>
      <div className={styles["user-check__container"]}>
        <div className={styles["user-check__content"]}>
          <label className={styles["user-check__item"]}>
            <p>login</p>
            <input type="text" name="login" value={user.login} onChange={onChangeUserInfo} />
          </label>
          <label className={styles["user-check__item"]}>
            <p>password</p>
            <input type="password" name="password" value={user.password} onChange={onChangeUserInfo} />
          </label>
          <button onClick={checkUser} className={styles["user-check__button"]}>
            Go
          </button>
			 {result}
        </div>
      </div>
    </section>
  );
}

export default CheckUser;
