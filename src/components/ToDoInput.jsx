import styles from "./ToDoInput.module.css";
const ToDoInput = () => {
  return (
    <div className={styles.ToDoInput}>
      <div className="container">
        <div className="row ToDoItemRow">
          <div className="col-sm-6">
            <input placeholder="Enter ToDo here" type="text" />
          </div>
          <div className="col-sm-4">
            <input type="date" />
          </div>
          <div className="col-sm-2">
            <button type="button" className="btn btn-success ToDoItemBtn">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToDoInput;
