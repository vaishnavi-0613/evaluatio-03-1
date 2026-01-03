function Customer() {
  const restaurants =
    JSON.parse(localStorage.getItem("restaurants")) || [];

  return (
    <div style={{ padding: 20 }}>
      <h2>Customer Dashboard</h2>

      {restaurants.length === 0 && <p>No restaurants available</p>}

      {restaurants.map((r) => (
        <p key={r.id}>{r.name}</p>
      ))}
    </div>
  );
}

export default Customer;
