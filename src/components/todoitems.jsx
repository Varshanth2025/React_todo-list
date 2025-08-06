import React from "react";
import unchecked from "./assets/unchecked.png";
import checked from "./assets/checked.png";
import cross from "./assets/cross.png";
import "./CSS/todoitems.css";
export const Todoitems = ({ no, text, display, setdata }) => {
  const del = (no) => {
    let data = JSON.parse(localStorage.getItem("data"));
    data = data.filter((todo) => todo.no !== no);
    setdata(data);
  };
  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("data"));
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        if (data[i].display === "") {
          data[i].display = "line-through";
        } else {
          data[i].display = "";
        }
        break;
      }
    }
    setdata(data);
  };
  return (
    <div className="todo-items">
      <div
        className={`todoitems-container ${display}`}
        onClick={() => {
          toggle(no);
        }}
      >
        {display === "" ? (
          <img src={unchecked} alt="" />
        ) : (
          <img src={checked} alt="" />
        )}
        <div className="todoitems-text">{text}</div>
      </div>
      <img src={cross} onClick={() => del(no)} className="cross-logo" alt="" />
    </div>
  );
};
