import React, { useState } from 'react'
import listIcon from '../assets/images/list.svg'
import gridIcon from '../assets/images/grid.svg'
import NotesItem from "./NotesItem"
import { useTranslation } from "react-i18next"

const Notes = ({ notes }) => {
    
    const [view, setView] = useState(true)
    
    let icon = view ? listIcon : gridIcon
    let text = view ? 'Список' : 'Сетка'
    
    const notesListClass = `notes__list ${!view ? 'active' : ''}`
    
    const { t } = useTranslation()
    
  return (
    <>
        <div className="notes">
            <div className="container">
                <div className="notes__top">
                    <h2 className="notes__top-title">
                        {t('allNotes')}
                    </h2>
                    <button onClick={() => setView(!view)} className="notes__top-btn">
                        <img src={icon} alt="" />
                        {text}
                    </button>
                </div>
                <div className={notesListClass}>
                    {notes.map((note,i) => (
                        <NotesItem 
                            key={note.id}
                            note={note}
                            view={view}
                        />
                    ))}
                </div>
            </div>
        </div>
    </>
  )
}

export default Notes