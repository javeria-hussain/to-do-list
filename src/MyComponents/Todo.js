import React from 'react'
//rafc likhna is default kei liye

const Todo = ({todo,onDelete}) => {
  return (
    <div>
    <h4>{todo.title}</h4>
    <p>{todo.desc}</p>
    {/* arrow function mein function call nai pass ho raha hai ab ismein ondelete pass karwa diya */}
    <button className='btn btn-sm btn-danger' onClick={()=>{onDelete(todo)}}>Delete</button>
      
    </div>
  )
}

export default Todo
