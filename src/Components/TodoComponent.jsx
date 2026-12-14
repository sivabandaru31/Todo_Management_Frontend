import {useState} from 'react'

const TodoComponent=()=>{

   const[title,setTitle]= useState('')
   const[description,setDescription] =useState('')
   const[completed,setCompleted]= useState(false)

   function  saveTodo(e){
    e.preventDefault()
    const todo={title,description,completed}
    console.log(todo)
   }
    return(
        <div className='container'>
            <div className='row'>
                <div className='card col-md-6 offset-md-3'> 
                    <h2 className='text-center'>Add todo</h2>
                    <div className='card-body'>
                        <form onSubmit={saveTodo}>
                            <div className='form-group mb-2'>
                                <label className='form-label text-start d-block'>Todo Title:</label>
                                <input
                                    type='text'
                                    className='form-control'
                                    placeholder="Enter Todo Tile:"
                                    name='title'
                                    value={title}
                                    onChange={(e)=>setTitle(e.target.value)}
                                > 
                                </input>

                                <div className='form-group mb-2'></div>
                                <label className='form-label text-start d-block'> Todo Description:</label>
                                <input 
                                     type='text'
                                     className='form-control'
                                     placeholder="Enter Todo Description:"
                                     name='description'
                                     value={description}
                                     onChange={(e)=> setDescription(e.target.value)}>
                                </input>
                            </div>

                            <div className='form-group mb-2'>
                                <label className='form-label text-start d-block'>Todo Completed:</label>
                                <select
                                className='form-control'
                                value={completed.toString()}
                                onChange={(e)=> setCompleted(e.target.value==='true')}
                                >
                                    <option value="false">No</option>
                                    <option value="true">YES</option>
                                </select>
                            </div>
                            {/* <button className='btn  btn-success' onClick={(e) => saveTodo(e)}>SaveTodo</button> */}
                            <button type='submit' className='btn btn-success'> Save Todo

                            </button>
                        </form>
                    </div>
                    
                </div>


            </div>

            
        </div>
    )
}
export default TodoComponent