import React, { useEffect, useState } from "react";
import "./App.css";
import { EmpolyeeData } from "./EmpolyeeData";

function App() {
  const [data, setData] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState(0);
  const [id, setId] = useState(0);
  const [isUpdate, setIsupdate] = useState(false);

  // useEffect(() => {
  //   const storedData = localStorage.getItem("employeeData");

  //   if (storedData) {
  //     setData(JSON.parse(storedData));
  //   } else {
  //     setData(EmpolyeeData);
  //   }
  // }, []);

  // useEffect(() => {
  //   localStorage.setItem("employeeData", JSON.stringify(data));
  // }, [data]);
  useEffect(() => {
    setData(EmpolyeeData);
  });
  const handleEdit = (id) => {
    const dt = data.filter((item) => item.id === id);
    if (dt !== undefined) {
      setIsupdate(true);

      setId(id);
      setFirstName(dt[0].FirstName);
      setLastName(dt[0].LastName);
      setAge(dt[0].Age);
    }
  };
  const handledelete = (id) => {
    if (id > 0) {
      if (window.confirm("are you sure ")) {
        const dt = data.filter((item) => item.id !== id);
        setData(dt);
      }
    }
  };
  const handleSave = () => {
    if (!firstName || !lastName || !age) {
      alert("All fields are required");
      return;
    }

    if (id === 0) {
      const newId =
        data.length > 0 ? Math.max(...data.map((item) => item.id)) + 1 : 1;

      const newEmployee = {
        id: newId,
        FirstName: firstName,
        LastName: lastName,
        Age: age,
      };

      setData([...data, newEmployee]);
    } else {
      const updatedData = data.map((item) =>
        item.id === id
          ? { ...item, FirstName: firstName, LastName: lastName, Age: age }
          : item,
      );

      setData(updatedData);
    }

    handleClear();
  };
  const handleClear = () => {
    setId(0);
    setFirstName("");
    setLastName("");
    setAge("");
    setIsupdate(false);
  };
  const handleUpdate = () => {
    const index = data.map((item) => item.id).indexOf(id);

    if (index === -1) return;

    const dt = [...data];

    dt[index].FirstName = firstName;
    dt[index].LastName = lastName;
    dt[index].Age = age;

    setData(dt);
    handleClear();
  };
  return (
    <div className="App">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "10px",
          marginBottom: "10px",
        }}
      >
        <div>
          <label>
            FirstName:
            <input
              type="text"
              placeholder="enter first name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            LastName:
            <input
              type="text"
              placeholder="enter last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>
        </div>
        <div>
          <label>
            Age:
            <input
              type="text"
              placeholder="enter age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>
        </div>
        <div>
          {!isUpdate ? (
            <button className="btn btn-primary" onClick={() => handleSave()}>
              save
            </button>
          ) : (
            <button className="btn btn-primary" onClick={() => handleUpdate()}>
              update
            </button>
          )}

          <button className="btn btn-danger" onClick={() => handleClear()}>
            clear
          </button>
        </div>
      </div>
      <table className="table table-hover">
        <thead>
          <tr>
            <td>Sr.No</td>
            <td>ID</td>
            <td>FirstName</td>
            <td>LastName</td>
            <td>Age</td>
            <td>Actions</td>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.id}</td>
                <td>{item.FirstName}</td>
                <td>{item.LastName}</td>
                <td>{item.Age}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleEdit(item.id)}
                  >
                    Edit
                  </button>
                  &nbsp;
                  <button
                    className="btn btn-danger"
                    onClick={() => handledelete(item.id)}
                  >
                    delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
