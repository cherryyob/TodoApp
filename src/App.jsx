import css from "../componant/todoItems.module.css";
import AddTodo from "../componant/AddTodo";
import AppName from "../componant/AppName";
import TodoItems from "../componant/TodoItems";
import ListNoData from "../componant/listNoData";
import "../componant/app.css";
import ItemTodoContextProvider from "../store/todo-items-store";

function App() {
  return (
    <ItemTodoContextProvider>
      <center className={css.todoContainer}>
        <AppName />
        <AddTodo></AddTodo>
        <ListNoData></ListNoData>
        <TodoItems />
      </center>
    </ItemTodoContextProvider>
  );
}
export default App;
