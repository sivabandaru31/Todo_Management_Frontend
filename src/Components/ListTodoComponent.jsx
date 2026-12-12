import React from 'react'
import {useState} from 'react'
const ListTodoComponent =()  =>{


  const dummyData=[
    {
      "id":1,
      "title":"learn core react",
      "description":"learn core react with examples",
      "completed":false
    },
    {
      "id":2,
      "title":"learn spring core ",
      "description":"learn spring core  with examples",
      "completed":false
    },
    {
      "id":3,
      "title":"learn spring boot",
      "description":"learn spring boot with examples",
      "completed":false
    }
  ]

  const [todos,setTodos]=useState(dummyData)

  return (
    <div className='container'>
      <h2 className='text-center'> List of Todos</h2>

      <div>
        <table className='table table-bordered table-striped'>
          <thead>
            <tr>
              <th>Todo Title</th>
              <th>Todo Description</th>
              <th>Todo Completed</th>
            </tr>
          </thead>
          <tbody>
            {
              todos.map(todo =>( 

                <tr key={todo.id}>
                  <td>{todo.title}</td>
                  <td>{todo.description}</td>
                  <td>{todo.completed ? 'YES': 'NO'}</td>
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
