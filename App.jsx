import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header'
import MovieList from './components/MovieList'
import BookingCart from './components/BookingCart'

function App() {
  const movies = [
    { id: 1, title: 'Avengers', price: 300 },
    { id: 2, title: 'Batman', price: 250 },
    { id: 3, title: 'Jawan', price: 200 },
    { id: 4, title: 'Inception', price: 280 }
  ]

  const [bookings, setBookings] = useState([])

  const totals = useMemo(() => {
    return bookings.reduce(
      (acc, booking) => {
        acc.totalTickets += booking.quantity
        acc.totalAmount += booking.subtotal
        return acc
      },
      { totalTickets: 0, totalAmount: 0 }
    )
  }, [bookings])

  function addBooking(movie, quantity) {
    const booking = {
      title: movie.title,
      price: movie.price,
      quantity,
      subtotal: movie.price * quantity
    }

    setBookings((prev) => [...prev, booking])
  }

  return (
    <div className="app-wrapper">
      <Header totalTickets={totals.totalTickets} totalAmount={totals.totalAmount} />

      <div className="app-grid">
        <div className="card">
          <MovieList movies={movies} addBooking={addBooking} />
        </div>
        <div className="card">
          <BookingCart bookings={bookings} />
        </div>
      </div>
    </div>
  )
}

export default App
