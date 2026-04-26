import { useContext } from "react";
import TodoItem1 from "../componant/TodoItem1";
import css from "./todoItems.module.css";
import { todoItemsContext } from "../store/todo-items-store";

function TodoItems() {
  const { todoDateAndText } = useContext(todoItemsContext);
  return (
    <div className={css.itemContainer}>
      {todoDateAndText.map((item) => (
        <TodoItem1
          className="css.itemsContainer"
          TodoName={item.name}
          TodoDate={item.date}
        />
      ))}
    </div>
  );
}
export default TodoItems;
