import Item from "./Item";
const ToDoItems = ({ toDoItems }) => {
  return (
    <div className="container">
      <div className="row ToDoItemRow">
        {toDoItems.map((item) => (
          <Item key={item} toDoName={item.toDoName} toDoDate={item.toDoDate} />
        ))}
      </div>
    </div>
  );
};
export default ToDoItems;
