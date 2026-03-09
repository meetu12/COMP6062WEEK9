import { useState } from "react";
import Form from "./Form";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(value: string) {
    setShowForm(false);

    setTimeout(() => {
      setMessage(`You entered: ${value}`);
    }, 1000);
  }

  return (
    <>
      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Hide" : "Show"}
      </button>

      {showForm ? <Form onSubmit={handleSubmit} /> : null}

      {message && <p>{message}</p>}
    </>
  );
}

export default App;