import { useRef } from "react";

function UnControlledForm() {

  const nameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Hello ${nameRef.current?.value}`);
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Uncontrolled Form</h2>

      <input
        type="text"
        ref={nameRef}
        placeholder="Enter your name"
      />

      <br /><br />

      <button type="submit">Submit</button>

    </form>
  );
}

export default UnControlledForm;