import React, { useEffect, useState } from "react";
import { getEmps, deleteEmp, updateEmp } from "../services/EmpService";

function EmployeeList() {

  const [emp, setEmp] = useState([]);

  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");
  const [desg, setDesg] = useState("");
  const [salary, setSalary] = useState("");

  const loadEmp = () => {
    getEmps()
      .then(res => setEmp(res.data))
      .catch(error => console.error(error));
  };

  useEffect(() => {
    loadEmp();
  }, []);

  const handleDelete = (id) => {
    deleteEmp(id).then(() => loadEmp());
  };

  const startEdit = (e) => {
    setEditId(e.id);
    setName(e.name);
    setDesg(e.desg);
    setSalary(e.salary);
  };

  const handleUpdate = () => {

    const updatedEmp = { name, desg, salary };

    updateEmp(editId, updatedEmp)
      .then(() => {
        setEditId(null);
        setName("");
        setDesg("");
        setSalary("");
        loadEmp();
      });
  };

  return (
    <div>

      <h3>Employee List</h3>

      {emp.map((e) => (
        <div key={e.id}>

          {editId === e.id ? (
            <>
              <input value={name} onChange={(i)=>setName(i.target.value)} />
              <input value={desg} onChange={(i)=>setDesg(i.target.value)} />
              <input value={salary} onChange={(i)=>setSalary(i.target.value)} />

              <button onClick={handleUpdate}>Save</button>
            </>
          ) : (
            <>
              {e.name} &nbsp;&nbsp;
              {e.desg} &nbsp;&nbsp;
              {e.salary} &nbsp;&nbsp;

              <button onClick={() => startEdit(e)}>Update</button>

              <button onClick={() => handleDelete(e.id)}>
                Delete
              </button>
            </>
          )}

        </div>
      ))}

    </div>
  );
}

export default EmployeeList;