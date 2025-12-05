import Article from "./Article";
import {linksList} from "./data"
import styles from "./styles/Articles.module.scss"
function Articles() {
	return ( 
		<section className={styles["article"]}>
			<div className={styles["article__container"]}>
				<div className={styles["article__content"]}>
					{
						linksList.map((article)=>(
							<Article key={article.id} name = {article.name} url={article.url} description={article.description}/>
						))
						
					}
					
				</div>
			</div>
		</section>
	 );
}

export default Articles;