import { useRef } from 'react'

function AddNote(props) {
    
    const refText = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault();
        const { target } = e
            const formData = new FormData(target)
            const data = Object.fromEntries(formData)
            props.onAdd(data)
            refText.current.value = ''
  };

    return (
        <>
              <form onSubmit={handleSubmit}>
                <div className="form__content">
                    <div className="form__label">New note</div>
                    <textarea name="content" type="text" className="input-field" id="input" ref={refText} /> 
                    <button className='input-btn'></button>                     
                       
                </div>
            </form>
        </>
    )

}

export default AddNote