import React, { useState, useEffect } from "react";
import { NoteData } from "./NoteData";

function App() {
  const [data, setData] = useState([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState();
  const [id, setId] = useState(0);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const storedData = localStorage.getItem("notes");

    if (storedData !== null) {
      setData(JSON.parse(storedData));
    } else {
      setData(NoteData);
    }
  }, []);

  useEffect(() => {
    {
      localStorage.setItem("notes", JSON.stringify(data));
    }
  }, [data]);
  // useEffect(() => {
  //   setData(NoteData);
  // }, []);
  const handleSave = () => {
    if (!validate()) return;
    // if (!firstName || !lastName || !phoneNumber) {
    //   alert("Please fill all fields");
    //   return;
    // }
    if (id === 0) {
      const newNote = {
        id: Date.now(),
        FirstName: firstName,
        LastName: lastName,
        PhoneNumber: phoneNumber,
      };

      setData([...data, newNote]);
    } else {
      const updatedData = data.map((item) =>
        item.id === id
          ? {
              ...item,
              FirstName: firstName,
              LastName: lastName,
              PhoneNumber: phoneNumber,
            }
          : item,
      );
      setData(updatedData);
    }

    handleClear();
  };

  const handleClear = () => {
    setFirstName("");
    setLastName("");
    setPhoneNumber("");
    setId(0);
  };
  const handleEdit = (id) => {
    const item = data.find((item) => item.id === id);

    if (item) {
      setFirstName(item.FirstName);
      setLastName(item.LastName);
      setPhoneNumber(item.PhoneNumber);
      setId(id);
    }
  };
  const handleDelete = (id) => {
    if (id > 0) {
      if (window.confirm("are you sure ")) {
        const updated = data.filter((item) => item.id !== id);
        setData(updated);
      }
    }
  };
  const filteredData = data.filter((item) =>
    `${item.FirstName} ${item.LastName} ${item.PhoneNumber}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const validate = () => {
    let newErrors = {};

    if (!firstName) {
      newErrors.firstName = "First name is required";
    } else if (!/^[A-Za-z]+$/.test(firstName)) {
      newErrors.firstName = "Only letters allowed";
    } else if (firstName.length < 3) {
      newErrors.firstName = "minimun 3 characters required";
    }

    if (!lastName) {
      newErrors.lastName = "Last name is required";
    } else if (!/^[A-Za-z]+$/.test(lastName)) {
      newErrors.lastName = "Only letters allowed";
    } else if (lastName.length < 3) {
      newErrors.lastName = "minimun 3 characters required";
    }

    if (!phoneNumber) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(phoneNumber)) {
      newErrors.phoneNumber = "Enter valid 10-digit number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  return (
    <div className="App">
      <div>
        <h1 style={{ color: "black" }}>Note App</h1>

        <div style={{ marginBottom: "15px" }}>
          <label>
            First Name :
            <input
              type="text"
              placeholder="Enter your Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            {errors.firstName && (
              <div style={{ color: "red" }}>{errors.firstName}</div>
            )}
          </label>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>
            Last Name :
            <input
              type="text"
              placeholder="Enter your Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            {errors.lastName && (
              <div style={{ color: "red" }}>{errors.lastName}</div>
            )}
          </label>
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>
            Phone Number :
            <input
              type="Number"
              placeholder="Enter your Number"
              value={phoneNumber}
              onChange={(e) => {
                const value = e.target.value;

                if (/^\d*$/.test(value) && value.length <= 10) {
                  setPhoneNumber(value);
                }
              }}
            />
            {errors.phoneNumber && (
              <div style={{ color: "red" }}>{errors.phoneNumber}</div>
            )}
          </label>
        </div>
        <div style={{ marginBottom: "20px", gap: "10px" }}>
          <button className="btn btn-primary" onClick={handleSave}>
            {id === 0 ? "Save" : "Update"}
          </button>
          &nbsp;
          <button className="btn btn-danger" onClick={handleClear}>
            clear
          </button>
        </div>
      </div>
      <div style={{ marginTop: "20px" }}>
        <h4>Details</h4>
        <div style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Search Details"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="table table-hover">
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>FirstName</th>
              <th>LastName</th>
              <th>PhoneNumber</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.FirstName}</td>
                <td>{item.LastName}</td>
                <td>{item.PhoneNumber}</td>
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
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
