import { useState, useEffect } from 'react';
import AddNote from './AddNote.jsx'
import ListNotes from './ListNotes.jsx'


function Notes() {
    const [notes, setNotes] = useState([]);

    const fetchNotes = async () => {
        try {
            const response = await fetch('http://localhost:7070/notes');
            const data = await response.json();
            setNotes(data);
            console.log("Данные обновлены!")
        } catch (error) {
            console.error('Error fetching notes:', error);
            }
        };

    const addNote = async (data) => {
        try {
            await fetch('http://localhost:7070/notes', {
                method: 'POST',
                body: JSON.stringify({ data })
            });
            fetchNotes();
        } catch (error) {
            console.error('Error adding note:', error);
        }
    };

    const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:7070/notes/${id}`, {
        method: 'DELETE'
      });
      fetchNotes();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

        
    useEffect(() => {
        fetchNotes();
    }, []);



    return (
        <>
            <div className='header'>
                <h2>Notes</h2>
                <div className='updateData' onClick={fetchNotes}></div>
            </div>
            <ListNotes notes={notes} onDelete={deleteNote} />
            <AddNote onAdd={addNote}/>
          
     </>
    )

}

export default Notes