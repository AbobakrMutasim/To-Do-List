import React from 'react'

function Form({description, setDescription , onAddItem}) {
    function handleSubmit(e) {
        e.preventDefault();
        if(! description){
            return alert("You Must Add a Value")
        }
    const NewItem = {
        id: Date.now(),
        description,
        selected: false,
    };
    onAddItem (NewItem);

    setDescription("");
    }
  return (
    <form className='form' onSubmit={handleSubmit}>
        <div className='form-control'>
            <input type="text" placeholder='Enter a task' value={description} 
            onChange={(e) => setDescription(e.target.value)} />
            <button className='btn-add'>Add</button>

        </div>
    </form>
  );
}
export default Form;