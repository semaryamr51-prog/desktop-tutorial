import { useState } from 'react'
import './App.css'

function App() {
  const [movieName, setMovieName] = useState('')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState('')
  const [movies, setMovies] = useState([])

  function addMovie() {
    if (movieName === '' || review === '' || rating === '') {
      alert('Please fill all fields')
      return
    }

    const newMovie = {
      id: Date.now(),
      name: movieName,
      review: review,
      rating: Number(rating)
    }

    setMovies([...movies, newMovie])

    setMovieName('')
    setReview('')
    setRating('')
  }

  function removeMovie(id) {
    const updatedMovies = movies.filter(movie => movie.id !== id)
    setMovies(updatedMovies)
  }

  return (
    <div className="app">
      <h1>Movies Watch List 🎬</h1>

      <div className="movie-form">
        <input
          type="text"
          placeholder="Movie name"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Your review"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="">Rating</option>
          <option value="1">1 Star</option>
          <option value="2">2 Stars</option>
          <option value="3">3 Stars</option>
          <option value="4">4 Stars</option>
          <option value="5">5 Stars</option>
        </select>

        <button onClick={addMovie}>
          Add Movie
        </button>
      </div>

      <div className="movie-list">

        {movies.length === 0 && (
          <p className="empty-message">
            No movies added yet.
          </p>
        )}

        {movies.map((movie) => (
          <div className="movie-card" key={movie.id}>

            <h2>{movie.name}</h2>

            <p>
              <strong>Review:</strong> {movie.review}
            </p>

            <p className="stars">
              {'⭐'.repeat(movie.rating)}
            </p>

            <p>
              Rating: {movie.rating}/5
            </p>

            <button
              className="remove-btn"
              onClick={() => removeMovie(movie.id)}
            >
              Remove
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}

export default App