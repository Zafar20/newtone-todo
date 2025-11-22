import React, { useState } from 'react'
import searchIcon from '../assets/images/search.svg'
import backIcon from '../assets/images/back.svg'
import closeIcon from '../assets/images/close.svg'
import { useTranslation } from "react-i18next"

const Navbar = ({ search, setSearch }) => {
  
  const [nav, setNav] = useState(true)
  
  const { t, i18n } = useTranslation()
  
  const changeLang = () => {
    const newLang = i18n.language == 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(newLang)
  }
  
  return (
    <>
        <nav className="nav">
           {nav ? (
            <>
              <button style={{ cursor: 'pointer' }} onClick={() => changeLang()} className="nav__lang">
                {i18n.language == 'ru' ? 'RU' : 'EN'}
              </button>
              <h1 className="nav__title">
                {t('notes')}
              </h1>
              <button className="nav__search" onClick={() => setNav(false)}>
                  <img src={searchIcon} alt="" />
              </button>
            </>
           ) : (
            <>
              <button className="nav__back" onClick={() => setNav(true)}>
                <img src={backIcon} alt="" />
              </button>
              <input 
                type="text" 
                className="nav__input" 
                placeholder="Поиск..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button className="nav__close" onClick={() => setSearch('')}>
                <img src={closeIcon} alt="" />
              </button>
            </>
           )}
            
        </nav>
    </>
  )
}

export default Navbar