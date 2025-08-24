import "./App.css";
// import
import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";

function Description() {
  let name = "Ayushman Biswal";
  return <p>My name is {name.toUpperCase()}</p>;
}

function App() {
  return (
    <ProductTab/>
  )
}

export default App;
