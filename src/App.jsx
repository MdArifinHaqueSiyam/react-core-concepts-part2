import "./App.css";
import Counter from './counter';
import Batsman from "./batsman";

function App() {
  function handleClick() {
    alert("I am clicked");
  }

  const handleClick3 = () => {
    alert('clicked 3');
  }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>

      <Counter></Counter>

      {/* <button onclick="handleClick()">Click me</button> */}
      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2() {
        alert('clicked 2')
      }}>Click me 2</button>
      <button onClick={handleClick3}>click me 3</button>
      <button onClick={() => alert('click 4')}>click me 4</button>
      <button onClick={()=>handleAdd5(7)}>Click me 5</button>
    </>
  );
}

export default App;
