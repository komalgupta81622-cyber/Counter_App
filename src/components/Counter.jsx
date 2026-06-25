import useCounter from "../hooks/useCounter";

function Counter({ title, initialValue }) {
  const { count, increment, decrement, reset } = useCounter(initialValue);

  return (
    <div>
      <h2>{title}</h2>

      <h3>Count: {count}</h3>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement}>Decrement</button>

      <button onClick={reset}>Reset</button>

      <hr />
    </div>
  );
}

export default Counter;
