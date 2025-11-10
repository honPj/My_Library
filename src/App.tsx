import { useEffect, useState } from 'react'
import BookCard from './components/bookcard'
import axios from 'axios'
import { useForm, type SubmitHandler } from 'react-hook-form'

interface Library {
  book_id: number
  book_name: string
  author: string
  published_date: string
  is_read: boolean
  created_at: string
}

type FormValues = {
  book_name: string
  author: string
  published_date: string
}

function App() {
  const [books, setBooks] = useState<Library[]>([]);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  
  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      setAdding(true);
      const response = await axios.post('http://localhost:3001/api/books', {
        book_name: data.book_name,
        author: data.author,
        published_date: data.published_date
      });
      alert(response.data.message);
      fetchBooks();
      reset();
    } catch (error) {
      console.error('Error adding book:', error);
      alert('Failed to add book');
    } finally {
      setAdding(false);
    }
  };

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Library[]>('http://localhost:3001/api/books');
      console.log(response)
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      alert('Failed to load books');
    } finally {
      setLoading(false);
    }
  }

  const deleteBook = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`http://localhost:3001/api/books/${id}`);
        fetchBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const markAsRead = async (id: number) => {
    try {
      await axios.patch(`http://localhost:3001/api/books/${id}/read`, {
        read_date: new Date().toISOString().split('T')[0]
      });
      fetchBooks();
    } catch (error) {
      console.error('Error marking book as read:', error);
    }
  };

  const getUnreadBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Library[]>('http://localhost:3001/api/books/unread');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching unread books:', error);
    } finally {
      setLoading(false);
    }
  };

  const getReadBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.get<Library[]>('http://localhost:3001/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching read books:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div style={{ padding: 20, maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <h2>📚 My Library</h2>
        <p>Track my favorite books!</p>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 30 }}>
        <button onClick={fetchBooks}>All Books</button>
        <button onClick={getUnreadBooks}>Unread</button>
        <button onClick={getReadBooks}>Read</button>
      </div>

      <div style={{ background: '#f5f5f5', padding: 20, borderRadius: 8, marginBottom: 30 }}>
        <h3 style={{ textAlign: 'center', marginBottom: 20 }}>Add New Book</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 15 }}>
            <div style={{ flex: 2 }}>
              <input
                {...register("book_name", { required: "Book name is required" })}
                placeholder="Enter book name"
                style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 5 }}
              />
              {errors.book_name && <div style={{ color: 'red', fontSize: 14, marginTop: 5 }}>{errors.book_name.message}</div>}
            </div>
            
            <div style={{ flex: 2 }}>
              <input
                {...register("author", { required: "Author name is required" })}
                placeholder="Enter author name"
                style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 5 }}
              />
              {errors.author && <div style={{ color: 'red', fontSize: 14, marginTop: 5 }}>{errors.author.message}</div>}
            </div>

            <div style={{ flex: 1 }}>
              <input
                type="date"
                {...register("published_date", { required: "Published date is required" })}
                style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 5 }}
              />
              {errors.published_date && <div style={{ color: 'red', fontSize: 14, marginTop: 5 }}>{errors.published_date.message}</div>}
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={adding}
            style={{ 
              width: '100%', 
              padding: 12, 
              background: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontSize: 16
            }}
          >
            {adding ? 'Adding Book...' : 'Add Book'}
          </button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {loading ? (
          <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: 40 }}>
            <h3>Loading books...</h3>
            <p>Please wait while we fetch your book list</p>
          </div>
        ) : books.length === 0 ? (
          <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: 40 }}>
            <h3>No books found</h3>
            <p>Add some books to your library to get started!</p>
            <button onClick={fetchBooks} style={{ marginTop: 10, padding: '8px 16px' }}>
              Refresh List
            </button>
          </div>
        ) : (
          books.map(book => (
            <BookCard key={book.book_id} book={book} deleteBook={deleteBook} markAsRead={markAsRead} />
          ))
        )}
      </div>
    </div>
  )
}

export default App
