import { useState } from "react";

// Initial packing items
// const initialItems = [
//   { id: 1, description: "Shirt", quantity: 5, packed: false },
//   { id: 2, description: "Pants", quantity: 2, packed: false },
// ];

function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({ onHandleItem }) {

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

function Item({ itemProp }) {
  return (
    <li style={itemProp.packed ? { textDecoration: "line-through" } : {}}>
      {itemProp.description} ({itemProp.quantity})
    </li>
  )
}

function PackingList({ itemsProp }) {
  return (
    <div className="list">
      <ul>
        {itemsProp.map((item) => (
          <Item key={item.id} itemProp={item} />
        ))}
      </ul>
    </div>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <em>You have X items in the list. You already packed Y (Z%).</em>
    </footer>
  );
}

function App() {

  //lift the state up to the parent <App /> component
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  return (
    <div className="app">
      <Logo />
      {/* form component is able to add a newly entered item */}
      <Form onHandleItem={handleAddItem}/>
      {/* packinglist component wants to render a list of items we have packed */}
      <PackingList itemsProp={items}/>
      <Stats />
    </div>
  );
}

export default App;
