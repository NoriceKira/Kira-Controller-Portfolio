import { useState } from "react"
import "./App.css";
import whiteControllerDrip from "./assets/white-controller-drip.JPG";
import blueControllerDisney from "./assets/blue-controller-disney.JPG";
import blackControllerCustom from "./assets/black-controller-custom.JPG";

function App() {
  const designs = [
    {
      id: 1,
      name: "Teal Drip",
      category: "Drip",
      image: whiteControllerDrip,
      description: "Teal drip-paint inspired controller.",
    },
    {
      id: 2,
      name: "Flounder",
      category: "Disney",
      image: blueControllerDisney,
      description: "Little Mermaid, Flounder character.",
    },
    {
      id: 3,
      name: "Custom Example",
      category: "Custom Designs",
      image: blackControllerCustom,
      description: "Black controller: Roblox, WWE, Dallas Cowboys",
    },
  ]

  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredDesigns =
    selectedCategory === "All"
      ? designs
      : designs.filter((design) => design.category === selectedCategory)

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0e1d45, #1d40c0, #341072)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <header className="hero">
  <p className="hero-label">Custom Gaming Designs</p>
  <h1>Kira’s Custom Controllers</h1>
  <p className="hero-text">
    Hand-designed controller concepts made with color, creativity, and personal style.
  </p>
</header>

      <p>Custom hand-painted gaming controllers.</p>

      <div style={{ marginTop: "25px", marginBottom: "25px" }}>
        <button
          onClick={() => setSelectedCategory("All")}
          style={buttonStyle}
        >
          All
        </button>

        <button
          onClick={() => setSelectedCategory("Drip")}
          style={buttonStyle}
        >
          Drip
        </button>

        <button
          onClick={() => setSelectedCategory("Disney")}
          style={buttonStyle}
        >
          Disney
        </button>

        <button
          onClick={() => setSelectedCategory("Custom Designs")}
          style={buttonStyle}
        >
          Custom Designs
        </button>
      </div>

      <h2>Showing: {selectedCategory}</h2>

      <p>Cards showing: {filteredDesigns.length}</p>

      <div>
        {filteredDesigns.map((design) => (
          <div
            key={design.id}
            style={{
              background: "white",
              color: "black",
              width: "260px",
              margin: "20px auto",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h2>{design.name}</h2>
            <img src={design.image} alt={design.name} style={{ width: "100%", height: "auto", marginBottom: "15px" }} />  
            <p>{design.description}</p>
            <p>
              <strong>Category:</strong> {design.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const buttonStyle = {
  padding: "15px 60px",
  margin: "15px",
  border: "none",
  borderRadius: "30px",
  cursor: "pointer",
  fontWeight: "bold",
}

export default App