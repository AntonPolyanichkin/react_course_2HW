import styles from "./styles/Article.module.scss"
function Article({name,url,description}) {

	return ( 
		<div className={`${styles["article__item"]} ${styles["item-article"]}`}>
			<h2 className={styles["item-article__title"]}>
				<a href={url} target="_blank" >{name}</a>
			</h2>
			<p className={styles["item-article__text"]}>
				<a href={url} target="_blank" >{description}</a>
			</p>
		</div>
	 );
}

export default Article;