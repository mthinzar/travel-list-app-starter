import Item from "./Item";

export default function PackingList({ itemsProp, onDeleteItem, onUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {itemsProp.map((item) => (
          <Item key={item.id}
            itemProp={item}
            onDeleteItemProp={onDeleteItem}
            onUpdateItemProp={onUpdateItem} />
        ))}
      </ul>
    </div>
  );
}
