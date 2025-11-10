import React from 'react'

interface Library {
  book_id: number
  book_name: string
  author: string
  published_date: string
  is_read: boolean
  created_at: string
}

interface BookCardProps {
  book: Library
  deleteBook: (id: number) => void
  markAsRead: (id: number) => void
}

const BookCard: React.FC<BookCardProps> = ({ book, deleteBook, markAsRead }) => {
  return (
    <div style={{ 
      background: 'white', 
      padding: 15, 
      border: '1px solid #ddd', 
      borderRadius: 8,
      position: 'relative'
    }}>
      <div style={{ 
        background: book.is_read ? '#28a745' : '#6c757d', 
        color: 'white', 
        padding: '5px 10px', 
        borderRadius: 12, 
        fontSize: 14,
        position: 'absolute',
        top: 10,
        right: 10
      }}>
        {book.is_read ? '✅ Read' : '📖 Unread'}
      </div>

      <h3 style={{ margin: '0 0 10px 0', paddingRight: 80, color: '#333' }}>{book.book_name}</h3>
      <p style={{ margin: '5px 0', color: '#333' }}><strong>Author:</strong> {book.author}</p>
      <p style={{ margin: '5px 0', color: '#333' }}><strong>Published:</strong> {new Date(book.published_date).toLocaleDateString()}</p>
      <p style={{ margin: '5px 0', color: '#666', fontSize: 14 }}>
        <strong>Added:</strong> {new Date(book.created_at).toLocaleDateString()}
      </p>

      <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
        {!book.is_read && (
          <button
            onClick={() => markAsRead(book.book_id)}
            style={{
              flex: 1,
              padding: 8,
              background: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: 5,
              cursor: 'pointer'
            }}
          >
            Mark as Read
          </button>
        )}
        <button
          onClick={() => deleteBook(book.book_id)}
          style={{
            flex: 1,
            padding: 8,
            background: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer'
          }}
        >
          Delete Book
        </button>
      </div>
    </div>
  )
}

export default BookCard
