import { useState } from "react";
import styles from "./styles/Cafe.module.scss"

function Cafe() {
	const [waitingList,setWaitingList] = useState([])
	const [processingList,setProcessingList] = useState([])
	const [completedList,setCompletedList] = useState([])
	const [newOrder,setNewOrder] = useState("")

	function getNewOrder(e) {
		setNewOrder(e.target.value)
	}


	function addNewOrder () {
		setWaitingList((prev) => [
			...prev,
			{ id: Date.now(), name: newOrder}
		 ]);
		 setNewOrder("");
	} 


	// function getCookOrder(id) {
	// 	const order = waitingList.find(el => el.id === id)
	// 	setProcessingList((prevList)=>[...prevList, order])

	// 	setWaitingList((prevList)=> prevList.filter(el => el.id!==id))
	// }

	// function getCompleatedOrder (id){
	// 	const compleatedOrder = processingList.find((el)=> el.id === id)

	// 	setCompletedList((prevList)=> [...prevList,compleatedOrder])

	// 	setProcessingList((prevList) => prevList.filter(el => el.id!==id))
	// }

	function changeProcessOrder(id, setNextProcesslist, prevProcessList,setPrevProcessList) {
		const order = prevProcessList.find(el => el.id === id)

		setNextProcesslist((prevList)=>[...prevList, order])

		setPrevProcessList((prevList) => prevList.filter(el => el.id!==id))
	}

	function getOrder(id) {
		setCompletedList((prevList) => prevList.filter((el)=>el.id !== id))
		alert("Enjoy your meal!")
	}

	return (
		<section className={styles.cafe}>
		  <div className={styles["cafe__container"]}>
			 <div className={styles["cafe__content"]}>
				
				<div className={`${styles["cafe__order-input"]} ${styles["new-order"]}`}>
				  <label htmlFor="new-order-input" className={styles["new-order__label"]}>
					 Add an order
				  </label>
				  <input
					 type="text"
					 id="new-order-input"
					 value={newOrder}
					 onChange={getNewOrder}
					 className={styles["new-order__input"]}
				  />
				  <button className={styles["new-order__button"]} onClick={addNewOrder}>
					 Add
				  </button>
				</div>
  
				<div className={styles["cafe__table-wrap"]}>
				  <table className={styles["table-cafe"]}>
					 <tbody>
						<tr>
						  <th>Waiting</th>
						  {waitingList.map(order => (
							 <td key={order.id} className={styles["table-cafe__cell"]}>
								<div className={styles["table-cafe__item"]}>
								  {order.name}
								  <button className={styles["table-cafe__button"]} onClick={()=> changeProcessOrder(order.id,setProcessingList,waitingList,setWaitingList)}>Cook</button>
								</div>
							 </td>
						  ))}
						</tr>
						<tr>
						  <th>Processing</th>
						  {processingList.map(order => (
							 <td key={order.id} className={styles["table-cafe__cell"]}>
								<div className={styles["table-cafe__item"]}>
								  {order.name}
								  <button className={styles["table-cafe__button"]} onClick={()=> changeProcessOrder(order.id,setCompletedList,processingList,setProcessingList)}>Cooked</button>
								</div>
							 </td>
						  ))}
						</tr>
						<tr>
						  <th>Completed</th>
						  {completedList.map(order => (
							 <td key={order.id} className={styles["table-cafe__cell"]}>
								<div className={styles["table-cafe__item"]}>
								  {order.name}
								  <button className={styles["table-cafe__button"]} onClick={()=> getOrder(order.id)}>Take the order</button>
								</div>
							 </td>
						  ))}
						</tr>
					 </tbody>
				  </table>
				</div>
  
			 </div>
		  </div>
		</section>
	 );
  }
  
  export default Cafe;