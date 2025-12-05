import styles from "./styles/Smile.module.scss";
function Smile({ curState = "none" }) {
  return (
    <div className={styles["picture-container"]}>
      <img src="https://img.freepik.com/free-vector/all-right-emoji-illustration_23-2151298395.jpg?semt=ais_hybrid&w=740&q=80" style={{ display: curState }} />
    </div>
  );
}

export default Smile;
