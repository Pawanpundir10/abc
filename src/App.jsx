import { useState } from 'react';
import './index.css';

// 1. Add the App component back in.
// This is the main component that React renders.
function App() {
  return (
    // This div will center your form on the page.
    <div className="flex justify-center items-center min-h-screen bg-gray-100 font-sans">
      <UserForm /> {/* It renders your UserForm component here */}
    </div>
  );
}

// 2. Your UserForm component is perfect as it is.
function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      `Form Submitted!\n\nName: ${formData.name}\nEmail: ${formData.email}\nAge: ${formData.age}`
    );
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        User Information Form
      </h2>
      
      <form onSubmit={handleSubmit}>
        {/* Name Input */}
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Email Input */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Age Input */}
        <div className="mb-6">
          <label htmlFor="age" className="block text-gray-700 font-bold mb-2">
            Age:
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

// 3. Now this line has a function named "App" to export.
export default App;