import styles from "./styles/businessTicket.module.scss"

function BusinessTicket() {

	function showOffer () {
		return window.confirm("Бажаєте закуск?")
	}
	return ( 
		<>
			<div className={styles["check-ticket__business-card"]}>
				<div className={styles["check-ticket__business-button"]}>
					<button>Newspaper</button>
					<button onClick={showOffer}>Cognac</button>
				</div>
			</div>
		</>
	 );
}

export default BusinessTicket;