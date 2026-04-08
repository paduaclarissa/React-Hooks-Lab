import { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Effect triggered!");
    document.title = `Count is ${count}`;
  }, [count]);

  const addCount = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>React Hooks Lab</h1>
      <div style={{ border: '2px solid blue', padding: '20px', display: 'inline-block' }}>
        <h2>Count is: {count}</h2>
        <button onClick={addCount} style={{ padding: '10px 20px' }}>
          Click to Increase
        </button>
      </div>
    </div>
  );
}

export default App;