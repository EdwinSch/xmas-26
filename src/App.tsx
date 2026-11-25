import logo from "./assets/Eetclub_logo.png";
import menu from "./data/menu.json";
import { MenuCard } from "./components/MenuCard";

function App() {
  return (
    <div className="App">
      <header>
        {<img src={logo} alt="Eetclub Logo" className="logo" />}
        <h3>27 december 2026</h3>
        <h1>Christmas Tasting Menu</h1>
      </header>

      <main>
        <section className="menu-list-container">
          {menu.map((item) => (
            <MenuCard
              key={item.id}
              title={item.title}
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
