function Employees() {
  return (
    <div className="container mt-5">
      <h1>Employees</h1>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Designation</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Prasad</td>
            <td>Developer</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Employees;