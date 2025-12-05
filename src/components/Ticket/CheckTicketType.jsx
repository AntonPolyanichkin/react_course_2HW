import { useState } from "react";
import EconomyTicket from "./EconomyTicket";
import BusinessTicket from "./BusinessTicket";
import styles from "./styles/checkTicket.module.scss";
function CheckTicketType() {
  const [ticketType, setTicketType] = useState(false);

  function checkTicketType(e) {
    if (e.target.value !== "select") {
      setTicketType(e.target.value);
    } else {
      setTicketType(false);
    }
  }
  console.log(ticketType);
  function showSelectedClass() {
    let ticket;
    if (ticketType) {
      if (ticketType === "business") {
        ticket = <BusinessTicket />;
      } else {
        ticket = <EconomyTicket />;
      }
    }
    return ticket;
  }
  return (
    <section className={styles["check-ticket"]}>
      <div className={styles["check-ticket__container"]}>
        <div className={styles["check-ticket__content"]}>
          <form action="#" className={styles["check-ticket__form"]}>
            <select name="form[]" value={ticketType} onChange={checkTicketType} className={styles["check-ticket__item-form"]}>
              <option value="select">Select ticket</option>
              <option value="business">Business ticket</option>
              <option value="econome">Economy ticket</option>
            </select>
          </form>
        </div>
        <div className={styles["check-ticket__component-wrap"]}>{showSelectedClass()}</div>
      </div>
    </section>
  );
}

export default CheckTicketType;
