// import TodoItem from "./TodoItem";
// export default function TodoList({ todoList, removeTodo, updateTodo }) {
//     return todoList.map((todo, index) => (
//     <TodoItem
//      key={todo.id} 
//      todo={todo}
//      index={index}
//      removeTodo={removeTodo}
//      updateTodo={updateTodo}
//      ></TodoItem>
// ));
//     }

import TodoItem from "./TodoItem";
import { TodoContext } from "../Context/TodoContext";
import { useContext } from "react";
export default function TodoList() {
  const { todos } = useContext(TodoContext);
  return todos.map((todo, index) => (
    <TodoItem key={todo.id} todo={todo} index={index}></TodoItem>
  ));
}