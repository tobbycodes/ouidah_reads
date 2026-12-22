import { useEffect, useState } from 'react'
import './App.css'

const MEMBER_ID = 1

// Fetch the current book collection from Django.
async function fetchBooks() {
  const response = await fetch('/api/books/')

  if (!response.ok) {
    throw new Error('Failed to fetch books')
  }

  const data = await response.json()
  return data.books
}

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [borrowingBookId, setBorrowingBookId] = useState(null)

  useEffect(() => {
    let ignore = false

    fetchBooks()
      .then((data) => {
        if (!ignore) {
          setBooks(data)
        }
      })
      .catch((error) => {
        if (!ignore) {
          setError(error.message)
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false)
        }
      })

    return () => {
      ignore = true
    }
  }, [])

  // Submit a borrowing request and refresh the book collection.
  async function handleBorrow(bookId) {
    try {
      setMessage('')
      setBorrowingBookId(bookId)

      const response = await fetch('/api/borrow/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          member_id: MEMBER_ID,
          book_id: bookId,
        }),
      })

      const data = await response.json()
      setMessage(data.message)

      if (response.ok) {
        const updatedBooks = await fetchBooks()
        setBooks(updatedBooks)
      }
    } catch {
      setMessage('Something went wrong. Please try again.')
    } finally {
      setBorrowingBookId(null)
    }
  }

  if (loading) {
    return <p>Loading books...</p>
  }

  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <main>
      <h1>Ouidah Reads</h1>
      <p>Explore our library collection.</p>

      {message && <p>{message}</p>}

      {books.length === 0 ? (
        <p>No books available in the library.</p>
      ) : (
        books.map((book) => (
          <div key={book.id}>
            <h2>{book.title}</h2>
            <p>Author: {book.author}</p>

            <p>
              {book.available ? 'Available' : 'On loan'}
            </p>

            {book.available && (
              <button
                onClick={() => handleBorrow(book.id)}
                disabled={borrowingBookId === book.id}
              >
                {borrowingBookId === book.id
                  ? 'Borrowing...'
                  : 'Borrow'}
              </button>
            )}
          </div>
        ))
      )}
    </main>
  )
}

export default App