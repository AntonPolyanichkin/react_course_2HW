import styles from "./styles/economyTicket.module.scss"

function EconomyTicket() {

	return ( 
		<div className={styles["economy-container"]}>
			<div className={styles["economy-container__form-wrap"]}>
				<form action="#" name="form[]" className={styles["economy-container__form"]}> 
					<select name="beer">
						<option value="white-beer">White beer</option>
						<option value="dark-beer">Dark beer</option>
					</select>
					<select name="snack">
						<option value="chips">chips</option>
						<option value="croutons">croutons</option>
					</select>
				</form>
			</div>
		</div>
	 );
}

export default EconomyTicket;