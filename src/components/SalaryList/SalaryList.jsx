import { workersList } from "./workers";
import styles from "./styles/SalaryList.module.scss";
function SalaryList() {
  return (
    <section className={styles["salary-list"]}>
      <div className={styles["salary-list__container"]}>
        <div className={styles["salary-list__content"]}>
          <ul>
            {workersList.map((worker,index) => (
              <li key={index}>{worker.name}: {worker.salary}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SalaryList;
