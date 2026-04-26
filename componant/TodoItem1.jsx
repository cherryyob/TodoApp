import { useContext } from "react";
import { MdDeleteSweep } from "react-icons/md";
import { todoItemsContext } from "../store/todo-items-store";

function TodoItem1({ TodoName, TodoDate }) {
  const { deleteItem } = useContext(todoItemsContext);

  return (
    <div>
      <div className="row kg-row">
        <div className="col-6">{TodoName}</div>
        <div className="col-4">{TodoDate}</div>
        <div className="col-2">
          <button
            onClick={() => {
              deleteItem(TodoName);
            }}
            className="btn btn-danger"
          >
            <MdDeleteSweep />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem1;
