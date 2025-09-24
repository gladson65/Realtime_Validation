import { useState } from 'react'
import './App.css'

function App() {

  const [user, setUser] = useState("");
  const [error, setError] = useState("");

  // User input validation
  function validate(value) {
    if (value.length < 3) return "Username must be at least 3 characters";
    if (!/^[a-zA-Z0-9_]+$/.test(value)) return "Only letters, numbers, underscores allowed";
    return "";
  }
  
  // To track the changes in the input field
  function handleChange(e) {
    const userString = e.target.value;
    setUser(userString);
    // real time input validation
    setError(validate(userString));
  }

  return (
    <>
      <section id='form-Section'>
        <form>
          <label htmlFor="username">Username</label>
          <input type='text' name='username' value={user} placeholder='Type your name' onChange={handleChange}
            style={{border: error ? "2px solid red": "2px solid green"}}
          />
          {
            error && 
            <p style={{fontSize: "1rem", color: "red"}}>
              {error}
            </p>
          }
          <button type='Submit'>Submit</button>
        </form>
      </section>
    </>
  )
}

export default App
