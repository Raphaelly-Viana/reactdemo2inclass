import { useState } from "react";
export default function LoginForm() {
  // input state values always need to be strings - empty initially
    const [form, setForm] = useState({ email: "rapha@gmail.com"});

const formSubmit = (event) => {
    event.preventDefault();
    try {
        
    const data = new FormData(event.target);
    const formData = Object.fromEntries(data);
    console.log(formData, aValue);
    throw new Error(" This is an error ");
    } catch (e) {
        console.error(e);
    }   
  };
  

  return (
    <form className="LoginForm componentBox" onSubmit={formSubmit}>
      <div className="formRow">
        <label>
          Email Address:
          {/* Controlled form element needs both value and onChange.
onChange handler uses event param e to access target
value.
Whenever user types, new value is stored in state. */}
          <input
            type="email"
            defaultValue={form.email}
            name="email"
            // onChange={(e) => setUserEmail(e.target.value)}
          />
        </label>
      </div>
      <div className="formRow">
        <label>
          Password:
          <input 
           autoComplete="true"
            type="password"
            defaultValue={form.Password}
            name="password"
            // onChange={(e) => setUserPassword(e.target.value)}
          />
        </label>
      </div>
      <button type="submit">Submit </button>
    </form>
  );
}

