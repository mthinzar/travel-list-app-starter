import {useState} from "react";

export default function Form({ onHandleItem }) {

  //declare state and state setter funtion

  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    // 1. Create a new item from the user input
    const newItem = {
      id: Date.now(),
      description: description,
      quantity: quantity,
      packed: false,
    };

    // 2. Add the new item to the items state
    onHandleItem(newItem);

    // 3. Reset the form fields to their default values
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>

      <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
        <option>1</option>
        <option>2</option>
        <option>3</option>
      </select>

      <input placeholder="Item..." type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)} />
      <button type="submit"> Add </button>

    </form>
  );
}
