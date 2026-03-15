function BookingCart({ bookings }) {
  const totalTickets = bookings.reduce((sum, booking) => sum + booking.quantity, 0)
  const totalAmount = bookings.reduce((sum, booking) => sum + booking.subtotal, 0)

  return (
    <section style={{ marginTop: '20px' }}>
      <h2>Your Bookings</h2>

      {bookings.length === 0 && <p>No tickets booked</p>}

      {bookings.map((booking, index) => (
        <div key={index} style={{ marginBottom: '8px' }}>
          <p style={{ margin: 0 }}>
            {booking.title} - {booking.quantity} ticket(s) x Rs. {booking.price} = Rs.{' '}
            {booking.subtotal}
          </p>
        </div>
      ))}

      <h3 style={{ marginBottom: '4px' }}>Total Tickets: {totalTickets}</h3>
      <h3 style={{ marginTop: 0 }}>Total Amount: Rs. {totalAmount}</h3>
    </section>
  )
}

export default BookingCart
