import { useState } from "react"
import API from "../services/api"

function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const res = await API.post("/auth/login", form)

      localStorage.setItem("token", res.data.token)

      alert("Login Successful")

    } catch (err) {

      alert("Login Failed")

    }

  }

  return (

    <div className="form-container">

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button>Login</button>

      </form>

    </div>
  )
}

export default Login