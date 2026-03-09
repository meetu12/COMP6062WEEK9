import { useRef, useEffect, useState } from "react";

type Props = {
  onSubmit: (value: string) => void;
};

function Form({ onSubmit }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <form>
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button type="button" onClick={() => onSubmit(inputValue)}>
        Submit
      </button>
    </form>
  );
}

export default Form;