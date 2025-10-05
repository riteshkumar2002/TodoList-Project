const ToDoItem = () => {
  return (
    <div className="container">
      <div className="row ToDoItemRow">
        <div className="col-sm-6">Buy milk</div>
        <div className="col-sm-4">12/10/2025</div>
        <div className="col-sm-2">
          <button type="button" className="btn btn-danger ToDoItemBtn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default ToDoItem;
