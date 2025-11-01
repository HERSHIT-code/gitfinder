import React, { useState, useEffect } from 'react'
import s from './Main.module.scss'
import { useDispatch, useSelector } from 'react-redux'
import '../../styles/main.scss'
import User from '../User/User'
import { getReposData, getUserData } from '../../store/user/userSlice'
import Reposes from '../Reposes/Reposes'
const Main = () => {
    const [input, setInput] = useState('')
    const [active, setActive] = useState(1)
    const [repoFilter, setRepoFilter] = useState('')
    const [displayedRepos, setDisplayedRepos] = useState([])
    const dispatch = useDispatch()
    const user = useSelector((state) => state.user.user)
    const repos = useSelector((state) => state.user.repos)
    const submit = (event) => {
        if (event.key === 'Enter') {
            if (input && input.length > 3) {
                dispatch(getUserData(input))
                dispatch(getReposData(input))
            } else {
                alert('Введите не менее 3 символов')
            }
        }
    }

    const rebuild = (arr) => {
        if (!Array.isArray(arr)) return []
        let out = [...arr]
        // filter by repoFilter (if provided)
        if (repoFilter && repoFilter.trim() !== '') {
            const q = repoFilter.toLowerCase()
            out = out.filter(r => r.name && r.name.toLowerCase().includes(q))
        }
        // sort according to active: 1 - name asc, 2 - stars desc, 3 - date desc
        if (active === 1) {
            out.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
        } else if (active === 2) {
            out.sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
        } else if (active === 3) {
            out.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        }
        return out
    }

    useEffect(() => {
        setDisplayedRepos(rebuild(repos || []))
    }, [repos, active, repoFilter])
    
    
    const submitBtn = () => {
        if (input && input.length > 3) {
            dispatch(getUserData(input))
            dispatch(getReposData(input))
        } else {
            alert('Введите не менее 3 символов')
        }
    }
  return (
   <>
        <div className={s.main}>
            <div className={s.main__top}>
                
                <input 
                type="text" 
                className={s.main__top_input} 
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => submit(event)}
                placeholder='Введите имя пользователя'
                />
                <button className={s.main__top_button} onClick={() => submitBtn()}>НАЙТИ</button>
            </div>
            {user ? <User/> : <h2 className={s.not__found}>Пользователь не найден или вы не ввели имя пользователя</h2> }
            
            <div className={s.main__bottom}>
                <p className={s.main__bottom_text}>Сортировка</p>
                <div className={s.main__bottom_box}>
                    <p className={`${s.main__bottom_box_text} ${active == 1 ? 'active' : ''}`}
                        onClick={() => setActive(1)}
                    >ИМЯ</p>
                    <p className={`${s.main__bottom_box_text} ${active == 2 ? 'active' : ''}`}
                        onClick={() => setActive(2)}
                    >ЗВЕЗДЫ</p>
                    <p className={`${s.main__bottom_box_text} ${active == 3 ? 'active' : ''}`}
                        onClick={() => setActive(3)}
                    >ДАТА</p>

                </div>
                
            </div>
            <div style={{marginTop: 12}}>
                <input
                    type="text"
                    placeholder="Фильтр репозиториев по имени"
                    value={repoFilter}
                    onChange={(e) => setRepoFilter(e.target.value)}
                    className={s.main__top_input}
                />
            </div>

            {displayedRepos && displayedRepos.length > 0 ? (
                displayedRepos.map((item, i) => (
                    <Reposes repos={item} key={i} />
                ))
            ) : (repos && Array.isArray(repos) && repos.length === 0) ? (
                <p className={s.not__found}>Репозиториев не найдено</p>
            ) : ''}
            

        </div>
   </>
  )
}

export default Main