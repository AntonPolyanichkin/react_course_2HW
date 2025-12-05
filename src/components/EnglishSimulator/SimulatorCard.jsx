
import styles from "./styles/SimulatorCard.module.scss";
import { useState } from "react";

function SimulatorCard({picture,word,tryAnswer,handler}) {
	const [userAnswer, setUserAnswer] = useState("")
	const [style, setStyle] = useState("")
function handleInput (e){
	setUserAnswer(e.target.value)
}

function checkAnswer (e){
	if(userAnswer.toLowerCase() === tryAnswer.toLowerCase() ){
		alert("Awesom!")
		setStyle("coorect-answer")
		handler()
		setUserAnswer("")
	}
	else{
		alert("Incorrect answer!")
		setStyle("incorrect-answer")
	}
}

	return ( 
		<div className={`${styles["english-simulator__card"]} ${styles.card} ${styles[style]}`}>
			<div className={styles["card__picture-wrap"]}>
				<img src={picture} alt="some task" />
			</div>
			<p className={styles["card__word"]}>{word}</p>
			<label htmlFor="answer-input" className= {styles["card__label"]}>Your answer</label>
			<input type="text" id="answer-input" className={styles["card__input"]} value={userAnswer} onChange={handleInput}/>
			<button className={styles["card__button"]} onClick={checkAnswer}>Check</button>
		</div>
	 );
}

export default SimulatorCard;