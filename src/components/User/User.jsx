import React from 'react'
import { logoDefault } from '../../helpers/reExport'
import s from './User.module.scss'
import { useSelector } from 'react-redux'
const User = () => {
  const {user} = useSelector((state) => state.user)
  return (
    <>
        <div className={s.user__wrapper}>
          <div className={s.user__img_box}>
                <img src={user.avatar_url ? user.avatar_url : logoDefault} alt={user?.login || 'User312'} className={s.user__img} />
                <a href={user?.html_url || '#'} target="_blank" rel="noopener noreferrer" className={s.user__link}>ПОСЕТИТЬ</a>
          </div>
          <div className={s.user__text_box}>
              <p className={s.user__text}>{user?.login}</p>
              <p className={s.user__text}>Репозиториев: {user.public_repos}</p>
              <p className={s.user__text}>Создан: {new Date(user.created_at).toLocaleDateString()}</p>
              <p className={s.user__text}>Подписчиков: {user.followers}</p>
              <p className={s.user__text}>Подписок: {user.following}</p>
          </div>
        </div>
    
    </>
  )
}

export default User