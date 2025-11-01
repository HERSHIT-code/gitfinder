
import s from './Reposes.module.scss'

const Reposes = ({repos}) => {
 
  
  return (
    <>
    <div className={s.reposes}>
        <div className={s.reposes__text_box}>
            <h2 className={s.reposes__title}>{repos.name}</h2>
            <p className={s.reposes__stars}>Кол-во звезд: {repos.stargazers_count} </p>
            <p className={s.reposes__date}>Дата добавления: {new Date(repos.created_at).toLocaleDateString()} </p>
        </div>
        
        <a className={s.reposes__button} href={repos.html_url} target='__blank'>ПОСЕТИТЬ</a>
    </div>
    </>
  )
}

export default Reposes