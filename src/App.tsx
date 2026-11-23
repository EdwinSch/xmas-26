import logo from "./assets/Eetclub_logo.png";
import menu from "./data/menu.json";
import { MenuItem } from "./components/menuItem";

function App() {
  return (
    <div className="App">
      <header>
        {<img src={logo} alt="Eetclub Logo" className="logo" />}
        <h1>Kerst 2026</h1>
      </header>

      <main>
        <section className="menu-container">
          {menu.map((item) => (
            <MenuItem
              key={item.id}
              course={item.course}
              description={item.description}
              pairing={item.pairing}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
