const Item = ({ toDoName, toDoDate }) => {
  return (
    <>
      <div className="col-sm-6">{toDoName}</div>
      <div className="col-sm-4">{toDoDate}</div>
      <div className="col-sm-2">
        <button type="button" className="btn btn-danger ToDoItemBtn">
          Delete
        </button>
      </div>
    </>
  );
};

export default Item;
