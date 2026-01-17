import React from 'react'

const Login = () => {

  const [state, setState] = React.useState("login")

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    password: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    // 🔥 Full screen center wrapper
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200">

      <form 
        onSubmit={handleSubmit} 
        className="sm:w-[350px] w-[90%] text-center border border-gray-300/60 rounded-2xl px-8 bg-white py-6 shadow-xl"
      >

        <h1 className="text-gray-900 text-3xl mt-6 font-medium">
          {state === "login" ? "Login" : "Sign up"}
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please sign in to continue
        </p>

        {state !== "login" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>
            <input 
              type="text" 
              name="name" 
              placeholder="Name" 
              className="border-none outline-none w-full text-sm" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
        )}

        <div className="flex items-center w-full mt-4 bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
            <rect x="2" y="4" width="20" height="16" rx="2" />
          </svg>
          <input 
            type="email" 
            name="email" 
            placeholder="Email" 
            className="border-none outline-none w-full text-sm" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="flex items-center mt-4 w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="11" x="3" y="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            className="border-none outline-none w-full text-sm" 
            value={formData.password} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="mt-4 text-right text-indigo-500">
          <button className="text-sm hover:underline" type="reset">
            Forgot password?
          </button>
        </div>

        <button 
          type="submit" 
          className="mt-4 w-full h-11 rounded-full text-white bg-indigo-500 hover:bg-indigo-600 transition"
        >
          {state === "login" ? "Login" : "Sign up"}
        </button>

        <p 
          onClick={() => setState(prev => prev === "login" ? "register" : "login")} 
          className="text-gray-500 text-sm mt-5 cursor-pointer"
        >
          {state === "login" ? "Don't have an account?" : "Already have an account?"} 
          <span className="text-indigo-500 ml-1 hover:underline">Click here</span>
        </p>

      </form>
    </div>
  )
}

export default Login
