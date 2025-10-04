import React, { useState } from "react";

export default function ToDo(props) {
    const [inputText, setInputText] = useState('');
    const handleEnterPress = (e) => {
        if (e.keyCode == 13) {
            props.addList(inputText)
            setInputText("")
        }
    }
    return (
        <div className="input-container">
            <input type="date" name="date" id="task-date" required />
            <input type="text" className="input-box-todo" placeholder="task? e.g. a project in react js." required
                value={inputText}
                onChange={e => {
                    setInputText(e.target.value);
                }}
            />
            <button className="add-btn"
                onClick={() => {
                    props.addList(inputText)
                    setInputText("")
                }}
            > + </button>

        </div>
    )
}