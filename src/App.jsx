import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import editIcon from './assets/images/edit.svg'
import Modal from "./components/Modal"
import NotesContext from "./context"
import { ToastContainer } from "react-toastify"

function App() {

  const setLocalStorage = () => localStorage.notes = JSON.stringify(notes)
  const getLocalStorage = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [notes, setNotes] = useState(getLocalStorage)
  const [currentNote, setCurrentNote] = useState(null)
  const [isEdit, setIsEdit] = useState(false)
  const [search, setSearch] = useState('')
  
  const searchedNotes = notes.filter((note) => note.title.toLowerCase().includes(search.toLowerCase()))
  


  useEffect(() => {
    setLocalStorage()
  }, [notes])

  const addOrChangeHandler = (note) => {
    if(currentNote?.id) {
      const updatedNotes = notes.map((item) => {
        if(item.id == note.id) {
          return note
        }
        return item
      })
      setNotes(updatedNotes)
    }else {
      setNotes([...notes, note])
    }
   
  }

  const deleteNoteHandler = (id) => {
    setNotes(notes.filter((note) => note.id != id))
  }
  
  const editNoteHandler = (note) => {
    setCurrentNote(note)
    setIsEdit(true)
    openModalHandler()
  }


  const openModalHandler = () => {
    setIsModalOpen(true)
  }

  const closeModalHandler = () => {
    setIsModalOpen(false)
    setIsEdit(false)
    setCurrentNote(null)
  }

  return (
    <>
      <NotesContext.Provider value={{
        addOrChangeHandler,
        deleteNoteHandler,
        closeModalHandler,
        editNoteHandler
      }}>
        <ToastContainer/>
        <Navbar search={search} setSearch={setSearch} />
        <Notes notes={searchedNotes} />
        {isModalOpen && <Modal isEdit={isEdit} currentNote={currentNote}/>}
        {!isModalOpen &&
          <button className="addNote" onClick={() => openModalHandler()}>
            <img src={editIcon} alt="" />
          </button>
        }
      </NotesContext.Provider>
    </>

  )
}

export default App
