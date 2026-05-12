import "./App.css"

const drinks = [
  { name: "Dr Pepper Classic", img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Dr_Pepper_can.png" },
  { name: "Dr Pepper Cherry", img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Dr_Pepper_Cherry_can.png" },
  { name: "Dr Pepper Zero", img: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Dr_Pepper_Zero_Sugar_can.png" },
  { name: "Dr Pepper Vanilla Float", img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Dr_Pepper_can.png" }
]

function App() {
  return (
    <div className="layout">
      
      {/* LEWY PANEL */}
      <aside className="sidebar">
        <h2>🥤 Dr Pepper World</h2>
        <ul>
          <li>Historia</li>
          <li>Smaki</li>
          <li>Produkty</li>
          <li>Kontakt</li>
        </ul>
      </aside>

      {/* GŁÓWNA STRONA */}
      <main className="content">
        <h1>Dr Pepper – kolekcja smaków</h1>
        <p>Wybierz swój ulubiony smak</p>

        <div className="grid">
          {drinks.map((d, i) => (
            <div className="card" key={i}>
              <img src={d.img} alt={d.name} />
              <h3>{d.name}</h3>
            </div>
          ))}
        </div>
      </main>

    </div>
  )
}

export default App