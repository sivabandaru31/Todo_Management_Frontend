import react from 'react'
import {useState,useEffect} from 'react'
import { getAllTodos,deleteTodo,completeTodo ,incompleteTodo} from '../Services/TodoService'

import { useNavigate } from 'react-router-dom'


const ListTodoComponent =()  =>{

  // const dummyData=[
  //   {
  //     "id":1,
  //     "title":"learn core react",
  //     "description":"learn core react with examples",
  //     "completed":false
  //   },
  //   {
  //     "id":2,
  //     "title":"learn spring core ",
  //     "description":"learn spring core  with examples",
  //     "completed":false
  //   },
  //   {
  //     "id":3,
  //     "title":"learn spring boot",
  //     "description":"learn spring boot with examples",
  //     "completed":false
  //   }
  // ]

  const [todos,setTodos]=useState([])

  const navigate=useNavigate()

  useEffect(()=> {
    listTodos();
  },[])

  function listTodos(){
      getAllTodos().then((response) => {
        setTodos(response.data)
      }).catch(error =>{
        console.log(error);
      } )
    }

    function addNewTodo(){
      navigate('/add-todo')
    }


    function updateTodo(id){
      console.log(id)
      navigate(`/update-todo/${id}`)
    }

    function removeTodo(id){
      deleteTodo(id).then((response)=>{
        listTodos();
      }).catch(error =>{ 
        console.log(error)
     })

    }
    function markcompleteTodo(id){
      completeTodo(id).then((response)=>{
        listTodos()
      }).catch(error =>{
        console.log(error)
      })
    }

    function markinCompleteTodo(id){
      incompleteTodo(id).then((response)=>{
        listTodos()
      }).catch(error =>{
        console.log(error)
      })
    }

  return (
    <div className='container'>
      <h2 className='text-center'> List of Todos</h2>
      <div className="d-flex justify-content-start mb-2">
      <button className='btn btn-primary mb-1' onClick={addNewTodo}>Add Todo</button>
      </div>
      <div>
        <table className='table table-bordered table-striped'>
          <thead>
            <tr>
              <th>Todo Title</th>
              <th>Todo Description</th>
              <th>Todo Completed</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              todos.map(todo =>( 

                <tr key={todo.id}>
                  <td>{todo.title}</td>
                  <td>{todo.description}</td>
                  <td>{todo.completed ? 'YES': 'NO'}</td>
                  <td>
                    <button className='btn btn-info' onClick={()=> updateTodo(todo.id)}>Update</button>
                    <button className='btn btn-danger ' onClick={()=> removeTodo(todo.id)} style={{marginLeft:'10px'}}>Delete</button>
                    <button className='btn btn-success' onClick={()=> markcompleteTodo(todo.id)} style={{marginLeft:'10px'}}> Complete </button>
                    <button className='btn btn-info' onClick={()=> markinCompleteTodo(todo.id)} style={{marginLeft:'10px'}}> Incomplete </button>
                  </td>
                </tr>
                
              ))
              
            }
            
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ListTodoComponent
