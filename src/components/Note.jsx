function Note(props) {

    return (
        <>
            <div id='props.note.id'className='note__text'>{props.note.data.content}
                <div className='note__close' onClick={() => props.onDelete(props.note.id)}>x</div>
            </div>
        </>
    )
}

export default Note