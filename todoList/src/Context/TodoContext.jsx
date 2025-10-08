// import React, { createContext, useState, useContext } from "react";
// // 1. Create the context
// export const TodoContext = createContext();
// // Custom provider component for this context.
// // Use it in App.jsx like <UserProvider>...</UserProvider>
// export const TodoProvider = (props) => {
//   // store the current user in state at the top level
//   const [currentUser, setCurrentUser] = useState({});
// //   const [state, dispach] = useReducer()  .... Another way to do

//   // sets user object in state, shared via context
//   const handleUpdateUser = (user) => {
//     setCurrentUser(user);
//   };
//   // 2. Provide the context.
//   // The Provider component of any context (UserContext.Provider)
//   // sends data via its value prop to all children at every level.
//   // We are sending both the current user and an update function
//   return (
//     <UserContext.Provider value={{ currentUser, handleUpdateUser }}>
//       {props.children}
//     </UserContext.Provider>
//   );
// };
// // 3. Use the context. This custom hook allows easy access
// // of this particular context from any child component
// export const useUserContext = () => {
//   return useContext(UserContext);
// };
// // Save as UserContext.jsx in a separate 'context' folder

import { createContext, useState } from "react";
// 1. Create the context
export const TodoContext = createContext();

export const TodoProvider = (props) => {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    const currentMaxId =
      todos.length == 0 ? 0 : Math.max(...todos.map((todo) => todo.id));
    const newTodo = { ...todo, id: currentMaxId + 1 };
    const copiedTodos = [...todos];
    copiedTodos.push(newTodo);
    setTodos(copiedTodos);
  };

  const removeTodo = (index) => {
    const copiedTodos = [...todos];
    copiedTodos.splice(index, 1);
    setTodos(copiedTodos);
  };

  const updateTodo = (index, todo) => {
    const copiedTodos = [...todos];
    copiedTodos.splice(index, 1, todo);
    setTodos(copiedTodos);
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, removeTodo, updateTodo }}>
      {props.children}
    </TodoContext.Provider>
  );
};