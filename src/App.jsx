import Counter from './Counter';
import Batsman from './Batsman';
import './App.css'

function App() {
  function handleClick(){
    alert('I am clicked!')
  }
  const handleClick3 = () => {
    alert('Clicked 3!')
  }

  const handleAdd5 = (num) =>{
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h3>vite+react</h3>

      <Counter></Counter>
      <Batsman></Batsman>
      

      <button>Click Me</button>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={handleClick3}>Click</button>
      <button onClick={() => handleAdd5(10)}> Click Add</button>
    </>
  )
}

export default App
