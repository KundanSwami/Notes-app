import React, { useState } from 'react'
import "./App.css"
import TodoInput from './components/to-do'
import Todolist from './components/to-do-list';
function App() {
  const [listTodo,setListTodo]=useState([]);
  let addList = (inputText)=>{
    if(inputText!=='')
      setListTodo([...listTodo,inputText]);
  }
  const deleteListItem = (key)=>{
    let newListTodo = [...listTodo];
    newListTodo.splice(key,1)
    setListTodo([...newListTodo])
  }
  return (
    <>
    <div className="main-container">
      <div className="center-container">
        <TodoInput addList={addList}/>
        <h3 className="app-heading">my tasks:</h3>
        <hr/>
        {listTodo.map((listItem,i)=>{
          return (
            <Todolist key={i} index={i} item={listItem} deleteItem={deleteListItem}/>
          )
        })}
      </div>
      <small>made with love by yours truly.</small>
    </div>
    </>
  )
}

export default App