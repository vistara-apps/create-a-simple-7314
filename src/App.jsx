import React, { useState } from 'react'
import Button from './components/Button'

function App() {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  const handlePrimaryClick = () => {
    setCount(count + 1)
    setMessage(`Primary button clicked ${count + 1} times!`)
  }

  const handleSecondaryClick = () => {
    setMessage('Secondary button clicked!')
  }

  const handleOutlineClick = () => {
    setMessage('Outline button clicked!')
  }

  const handleReset = () => {
    setCount(0)
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Simple React App
          </h1>
          <p className="text-lg text-gray-600">
            A clean app with reusable button components
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 sm:p-8 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 text-center">
            Button Examples
          </h2>
          
          <div className="space-y-6">
            {/* Button variants */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                variant="primary" 
                onClick={handlePrimaryClick}
                className="w-full sm:w-auto"
              >
                Primary Button
              </Button>
              <Button 
                variant="secondary" 
                onClick={handleSecondaryClick}
                className="w-full sm:w-auto"
              >
                Secondary Button
              </Button>
              <Button 
                variant="outline" 
                onClick={handleOutlineClick}
                className="w-full sm:w-auto"
              >
                Outline Button
              </Button>
            </div>

            {/* Button sizes */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4 text-center">
                Different Sizes
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="small" variant="primary">
                  Small
                </Button>
                <Button size="medium" variant="primary">
                  Medium
                </Button>
                <Button size="large" variant="primary">
                  Large
                </Button>
              </div>
            </div>

            {/* Disabled state */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-medium text-gray-700 mb-4 text-center">
                Disabled State
              </h3>
              <div className="flex justify-center">
                <Button disabled variant="primary">
                  Disabled Button
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Message display */}
        {message && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 text-center font-medium">{message}</p>
          </div>
        )}

        {/* Reset button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            onClick={handleReset}
            className="w-full sm:w-auto"
          >
            Reset Count & Message
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App