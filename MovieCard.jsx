import { useState } from 'react'

function MovieCard({ movie, addBooking }) {
  const [quantity, setQuantity] = useState(1)

  return (
    <div
      style={{
        border: '1px solid #ccc',
        margin: '10px 0',
        padding: '12px',
        borderRadius: '8px'
      }}
    >
      <h3 style={{ margin: '0 0 8px' }}>{movie.title}</h3>
      <p style={{ margin: '0 0 8px' }}>Price per Ticket: Rs. {movie.price}</p>

      <label>
        Tickets:{' '}
        <select
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((count) => (
            <option key={count} value={count}>
              {count}
            </option>
          ))}
        </select>
      </label>

      <div style={{ marginTop: '10px' }}>
        <button onClick={() => addBooking(movie, quantity)}>Book Now</button>
      </div>
    </div>
  )
}

export default MovieCard
