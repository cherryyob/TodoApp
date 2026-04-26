import { useContext } from "react";
import { todoItemsContext } from "../store/todo-items-store";

const emptyData = () => {
  const { todoDateAndText } = useContext(todoItemsContext);
  return todoDateAndText.length === 0 && <h1>No Panding Task</h1>;
};
export default emptyData;
