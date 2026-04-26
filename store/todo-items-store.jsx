import { createContext, useReducer } from "react";
export const todoItemsContext = createContext({
  todoDateAndText: [],
  addNewItem: () => {},
  deleteItem: () => {},
});
////////////////////////////////////////////////////////////
const itemTodoReducer = (currentItemState, action) => {
  let newItem = [];
  if (action.type === "ITEM_ADD") {
    newItem = [
      ...currentItemState,
      { name: action.payload.name, date: action.payload.date },
    ];
    console.log(newItem, "item add");
  } else if (action.type === "ITEM_DELETE") {
    newItem = currentItemState.filter((item) => {
      item.name !== action.payload.name;
      console.log("hihi", newItem);
    });
  }

  return newItem;
};
/////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////

const itemTodoContextProvider = ({ children }) => {
  const [todoDateAndText, dispatchItemTodo] = useReducer(itemTodoReducer, []);
  const deleteItem = (name) => {
    const deleteItemAction = {
      type: "ITEM_DELETE",
      payload: { name: name },
    };
    dispatchItemTodo(deleteItemAction);
  };

  const addNewItem = (taskData, taskDate) => {
    const newItemsAction = {
      type: "ITEM_ADD",
      payload: {
        name: taskData,
        date: taskDate,
      },
    };
    dispatchItemTodo(newItemsAction);
  };
  return (
    <todoItemsContext.Provider
      value={{
        todoDateAndText,
        addNewItem,
        deleteItem,
      }}
    >
      {children}
    </todoItemsContext.Provider>
  );
};
export default itemTodoContextProvider;
