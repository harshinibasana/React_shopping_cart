

import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";   // <-- Make sure you created store.js
import AddCart from "./components/AddCart";
import TodoApp from "./components/TodoApp";

import "./App.css";


function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
      <h1 className="harshini-heading">Designed by Harshini Basana</h1>
  
        <AddCart />
        <TodoApp />
      </div>
    </Provider>
  );
}

export default App;

