import React, { useContext, useState } from 'react'
import { v4 } from "uuid"
import NotesContext from "../context"
import { toast } from "react-toastify"

const Modal = ({ currentNote, isEdit }) => {
    
    const { addOrChangeHandler, closeModalHandler } = useContext(NotesContext)
    
    const [title, setTitle] = useState(currentNote?.title ?? '')
    const [content, setContent] = useState(currentNote?.text ?? '')
      
    
    const addOrChangeNote = () => {
        if(title.length > 2 && content.length > 2) {
            const note = {
                id: currentNote?.id ?? v4(),
                title: title,
                text: content,
                date: new Date().toLocaleDateString(),
            }
            addOrChangeHandler(note)
            closeModalHandler()
            let msg = currentNote?.id ? 'Заметка была изменена' : `Заметка ${title} добавлена`
            toast.success(msg, {
                position: 'top-right',
                autoClose: 1000
            })
        }else {
            toast.warning(`Нужно вести минимум 3 символа`, {
                position: 'top-right',
                autoClose: 1000
            })
        }
    }
    
  
    
    
  return (
    <>
        <div className="modal"  onClick={() => closeModalHandler()}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__box-title">
                    {isEdit ? 'Изменить заметку': 'Добавить заметку'}
                </h2>
                <div className="modal__box-fields">
                    <label>
                        <input 
                            type="text" 
                            placeholder="Title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                        <span>Title</span>
                    </label>
                    <label>
                        <input 
                            type="text" 
                            placeholder="Content"
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                        />
                        <span>Content</span>
                    </label>
                </div>
                <div className="modal__box-btns">
                    <button onClick={() => closeModalHandler()} className="modal__box-btn red">Отмена</button>
                    <button onClick={() => addOrChangeNote()} className="modal__box-btn blue">
                        {isEdit ? 'Изменить' : 'Добавить'}
                    </button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Modal