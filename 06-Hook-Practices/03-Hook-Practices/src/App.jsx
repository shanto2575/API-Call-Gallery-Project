import React, { useState } from 'react'

const App = () => {
  const [username, setUsername] = useState('')
  const [loggedInUser, setLoggedInUser] = useState('')

  // Input change handler
  const handleChange = (e) => {
    setUsername(e.target.value)
  }

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault() // prevent page reload
    if (username.trim() !== '') {
      setLoggedInUser(username)
      setUsername('') // clear input
    }
  }

  // Logout handler
  const handleLogout = () => {
    setLoggedInUser('')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      {loggedInUser ? (
        // Logged in view
        <div className="text-center">
          <h2 className="text-3xl font-bold text-green-500 mb-4">
            Welcome, {loggedInUser}!
          </h2>
          <button
            onClick={handleLogout}
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      ) : (
        // Login form
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-4">Login</h2>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={handleChange}
            className="border p-2 mb-4 rounded-lg w-64"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Submit
          </button>
        </form>
      )}

    </div>
  )
}

export default App
