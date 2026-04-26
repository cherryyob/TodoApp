import { useRef, useContext } from "react";
import css from "./addTodo.module.css";
import { TbLayoutGridAdd } from "react-icons/tb";
import { todoItemsContext } from "../store/todo-items-store";

function AddTodo() {
  const todoName = useRef();
  const todoDate = useRef();
  const changes = useRef(0);

  const { addNewItem } = useContext(todoItemsContext);
  const handleAddButton = () => {
    addNewItem(todoName.current.value, todoDate.current.value);
    todoName.current.value = "";
    todoDate.current.value = "";
  };

  return (
    <form
      className="row kg-row items-container"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="col-6">
        <input
          ref={todoName}
          className={css.input}
          type="text"
          placeholder="Enter Todo Here"
        ></input>
      </div>
      <div className="col-4">
        <input ref={todoDate} type="date"></input>
      </div>
      <div className="col-2">
        <button
          type="submit"
          className="btn btn-success"
          onClick={handleAddButton}
        >
          <TbLayoutGridAdd />
        </button>
      </div>
    </form>
  );
}
export default AddTodo;
