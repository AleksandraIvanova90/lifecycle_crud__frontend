import Note from './Note'

function ListNotes(props) {
    const content = props.notes

    const list = content.map((note) => 
        <div key={note.id.toString()} className="note" >
            <Note note={note} onDelete={props.onDelete}/>
        </div>
     )

    if(content.length === 0) {
        return (
            <div className='content'>Информация отсутствует. Добавьте данные.</div>
        )
    } else {
          return(
            <div className='content'>
                {list}
            </div>

          )
    }


}

export default ListNotes