export default function Item({ itemProp, onDeleteItemProp, onUpdateItemProp }) {
  return (
    <li style={itemProp.packed ? { textDecoration: "line-through" } : {}}>
      <input type="checkbox"
            checked={itemProp.packed}
            onChange={() => onUpdateItemProp(itemProp.id)} />
      {itemProp.description} ({itemProp.quantity})
      <button onClick={() => onDeleteItemProp(itemProp.id)}>
        ❌
      </button>
    </li>
  );
}
