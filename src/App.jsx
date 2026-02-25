import { useState } from "react";

function App() {
  const products = [
  { id: 1, name: "Tomato", price: 40, category: "Vegetable",
    image: "https://bittmanproject.com/wp-content/uploads/engin-akyurt-HrCatSbULFY-unsplash-1536x1152.jpg" },

  { id: 2, name: "Potato", price: 30, category: "Vegetable",
    image: "https://cdn.pixabay.com/photo/2014/08/06/20/32/potatoes-411975_1280.jpg" },

  { id: 3, name: "Carrot", price: 50, category: "Vegetable",
    image: "https://foodcare.in/cdn/shop/files/carrot.jpg?v=1768271273&width=550" },

  { id: 4, name: "Onion", price: 35, category: "Vegetable",
    image: "https://arunachalobserver.org/wp-content/uploads/2024/12/full-frame-shot-of-onions-in-market-stall-562386223-59b97e59845b340010f8d76e.jpg" },

  { id: 5, name: "Spinach", price: 25, category: "Vegetable",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300" },

  { id: 6, name: "Apple", price: 120, category: "Fruit",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=300" },

  { id: 7, name: "Banana", price: 60, category: "Fruit",
    image: "https://img.etimg.com/thumb/msid-124586413,width-300,height-225,imgsize-59310,resizemode-75/russia-to-boost-banana-import-from-indiabr.jpg" },

  { id: 8, name: "Orange", price: 80, category: "Fruit",
    image: "https://www.fruitsmith.com/pub/media/wysiwyg/Orange.jpg" }
];


  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const increaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
};

const decreaseQty = (id) => {
  setCart(
    cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};

const removeItem = (id) => {
  setCart(cart.filter((item) => item.id !== id));
};


  const addToCart = (item) => {
    const exists = cart.find((x) => x.id === item.id);

    if (exists) {
      setCart(
        cart.map((x) =>
          x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((item) => {
    return (
      (filter === "All" || item.category === filter) &&
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={{ fontFamily: "Arial", backgroundColor: "#eef7f0", minHeight: "100vh" }}>
      
      {/* Header */}
      <header style={{ backgroundColor: "#1b5e20", color: "white", padding: "25px", textAlign: "center" }}>
        <h1 style={{ fontSize: "32px" }}>
          DivyamDeliversVeggies 🥬🚚
        </h1>
        <p>Fresh • Organic • Fast Delivery</p>
        <div style={{ maxWidth: "800px", margin: "30px auto" }}>
  <h2>🛒 Your Cart</h2>

  {cart.length === 0 && <p>No items added yet.</p>}

  {cart.map((item) => (
    <div key={item.id} style={{
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      background: "white",
      padding: "10px",
      borderRadius: "8px"
    }}>
      <span style={{ color: "black", fontWeight: "bold" }}>
  {item.name}
</span>


      <div>
        <button onClick={() => decreaseQty(item.id)}>➖</button>
        <span style={{ margin: "0 10px", color: "black", fontWeight: "bold" }}>
  {item.quantity}
</span>

        <button onClick={() => increaseQty(item.id)}>➕</button>
      </div>

      <button
        style={{ color: "red", border: "none", background: "transparent" }}
        onClick={() => removeItem(item.id)}
      >
        ❌
      </button>
    </div>
  ))}

  {cart.length > 0 && (
    <h3 style={{ marginTop: "10px" }}>
      Total: ₹{total}
    </h3>
  )}
</div>

      </header>

      {/* Search & Filter */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Search vegetables or fruits..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", width: "250px", marginRight: "10px" }}
        />

        <button onClick={() => setFilter("All")} style={filterBtn}>All</button>
        <button onClick={() => setFilter("Vegetable")} style={filterBtn}>Vegetables</button>
        <button onClick={() => setFilter("Fruit")} style={filterBtn}>Fruits</button>
      </div>

      {/* Products Grid */}
      <div style={{
        maxWidth: "1200px",
        margin: "30px auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        {filteredProducts.map((item) => (
          <div key={item.id} style={cardStyle}>
            <img src={item.image} width="150px" alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price} per kg</p>
            <button style={buttonStyle} onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer style={{
        backgroundColor: "#1b5e20",
        color: "white",
        textAlign: "center",
        padding: "15px"
      }}>
        DivyamDeliversVeggies with Freshness Guaranteed 🌿

      </footer>
    </div>
  );
}

const cardStyle = {
  backgroundColor: "white",
  padding: "15px",
  textAlign: "center",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const buttonStyle = {
  backgroundColor: "#2e7d32",
  color: "white",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
  borderRadius: "6px",
  marginTop: "10px"
};

const filterBtn = {
  margin: "5px",
  padding: "8px 12px",
  border: "none",
  cursor: "pointer",
  borderRadius: "6px",
  backgroundColor: "#4caf50",
  color: "white"
};

export default App;
