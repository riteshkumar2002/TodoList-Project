import AppName from "./components/AppName";
import ToDoInput from "./components/ToDoInput";
import ToDoItems from "./components/ToDoItems";
import toDoItems from "./components/ItemList";
import "./App.css";
function App() {
  return (
    <center className="ToDoAppContainer">
      <AppName />
      <ToDoInput />
      <div className="ToDoItemContainer">
        <ToDoItems toDoItems={toDoItems} />
      </div>
    </center>
  );
}

export default App;
