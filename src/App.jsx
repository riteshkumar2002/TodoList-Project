import AppName from "./components/AppName";
import ToDoInput from "./components/ToDoInput";
import ToDoItem from "./components/ToDoItem";
import "./App.css";
function App() {
  return (
    <center className="ToDoAppContainer">
      <AppName />
      <ToDoInput />
      <div className="ToDoItemContainer">
        <ToDoItem />
      </div>
    </center>
  );
}

export default App;
