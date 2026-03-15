function Header({ totalTickets, totalAmount }) {
  return (
    <header
      style={{
        background: '#222',
        color: 'white',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}
    >
      <h2 style={{ margin: 0 }}>BookMyShow Clone</h2>
      <p style={{ margin: '8px 0 0' }}>Total Tickets: {totalTickets}</p>
      <p style={{ margin: '4px 0 0' }}>Total Amount: Rs. {totalAmount}</p>
    </header>
  )
}

export default Header
