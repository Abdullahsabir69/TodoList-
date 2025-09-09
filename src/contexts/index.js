import { createContext, useContext } from "react";

// Create the context
export const TodoContext = createContext();

// Create the provider (used in App.jsx)
export const TodoProvider = TodoContext.Provider;

// Custom hook to use the context
export const useTodo = () => {
  return useContext(TodoContext);
};
