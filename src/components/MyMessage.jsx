import { useEffect } from 'react'

export const MyMessage = ({ message, error, setMessage }) => {
  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      setMessage('')
    }, 3000)

    return () => clearTimeout(timer)
  }, [message])

  if (!message) return null

  return (
    <p className={`text-sm ${error ? 'text-red-500' : 'text-green-500'}`}>
      {message}
    </p>
  )
}
