import React, { useEffect, useRef, useState } from "react";
import "./CSS/todo.css";
import { Todoitems } from "./todoitems";
let count = 0;
export const Todo = () => {
  const [data, setdata] = useState([]);
  const inputref = useRef(null);
  const clicked = () => {
    setdata([
      ...data,
      { no: count++, text: inputref.current.value, display: "" },
    ]);
    inputref.current.value = "";
    localStorage.setItem("count", count);
  };
  useEffect(() => {
    setdata(JSON.parse(localStorage.getItem("data")));
    count = localStorage.getItem("count");
  }, []);
  useEffect(() => {
    setTimeout(() => {
      console.log(data);
      localStorage.setItem("data", JSON.stringify(data));
    }, 100);
  }, [data]);
  return (
    <div className="todo">
      <div className="todo-header">Todo-list</div>
      <div className="todo-add">
        <input
          ref={inputref}
          type="text"
          placeholder="Add you task"
          className="todo-input"
        />
        <div onClick={clicked} className="todo-add-btn">
          Add
        </div>
      </div>
      <div className="todo-list">
        {data.map((item, index) => (
          <Todoitems
            key={index}
            setdata={setdata}
            no={item.no}
            text={item.text}
            display={item.display}
          />
        ))}
      </div>
    </div>
  );
};
