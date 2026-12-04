import { useState } from "react";
import Form from "./Form";
import Logo from "./Logo";
import Stats from "./Stats";
import PackingList from "./PackingList";

function App() {

  //lift the state up to the parent <App /> component
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  function handleDeleteItem(id) {
    setItems((prevItem) => prevItem.filter((item) => item.id !== id));
  }

  function handleUpdateItem(id) {
    setItems((prevItem) => prevItem.map((item) => {
      return item.id === id ? { ...item, packed: !item.packed } : item;
    }));
  }

  return (
    <div className="app">
      <Logo />
      {/* form component is able to add a newly entered item */}
      <Form onHandleItem={handleAddItem} />
      {/* packinglist component wants to render a list of items we have packed */}
      <PackingList
        itemsProp={items}
        onDeleteItem={handleDeleteItem}
        onUpdateItem={handleUpdateItem} />
      <Stats itemsProp={items}/>
    </div>
  );
}

export default App;
