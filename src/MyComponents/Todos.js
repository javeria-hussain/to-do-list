import React from "react";
import Todo from "./Todo";

const Todos = (props) => {
  let myStyle = {
    minHeight: "70vh"
  }
  return (
    <div className="container my-3" style={myStyle}>
      {/* text center se todo list center mein agaya aur my-3 se margin agaya */}
      <h3 className="text-center ">Todos List</h3>
      {/* agar todo list khaali hai to no todos likh kei aye wana yeh function run karo */}
      
      {props.todos.length===0? "No Todos to display":
      props.todos.map((todo) => {
        // empty tag <></> use karna hai multiple elements wrap karne ke liye
        //key={todo.sno}   isko na likhnay se error  aye ga map function ki koi unique key hoti hi hai
        return(
          <>
         <Todo todo={todo} key={todo.sno} onDelete={props.onDelete} /><hr />
         </>
        )
      })
      }
    </div>
  )
}

export default Todos;
