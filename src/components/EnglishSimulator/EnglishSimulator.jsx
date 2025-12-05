import { cards } from "./words";
import styles from "./styles/EnglishSimulator.module.scss";
import SimulatorCard from "./SimulatorCard";
import { useState } from "react";
function EnglishSimulator() {
  const [currentCard, setCurrentCard] = useState(0);
  function changeCurrentCard() {
	if(currentCard < cards.length - 1){
		setCurrentCard((prevCard) => prevCard + 1);
		
	}
    
  }
  const card = cards[currentCard];
  return (
    <section className={styles["english-simulator"]}>
      <div className={styles["english-simulator__container"]}>
        <div className={styles["english-simulator__content"]}>
			{card && <SimulatorCard picture={card.image} word = {card.word} tryAnswer={card.tryAnswer} handler={changeCurrentCard} />}
			</div>
      </div>
    </section>
  );
}

export default EnglishSimulator;
