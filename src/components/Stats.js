export default function Stats({ itemsProp }) {
  if (itemsProp.length === 0) {
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </footer>
    );
  }

  const numOfItems = itemsProp.length;

  //calculate the total number of items that i packed
  const numOfPackedItems = itemsProp.filter((item) => item.packed).length;

  //calculate the % of packed
  const percentageOfPackedItems = Math.round((numOfPackedItems / numOfItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentageOfPackedItems === 100
          ? "You got everything"
          : `You have ${numOfItems} items in the list. You already packed ${numOfPackedItems} (${percentageOfPackedItems}%).`}
      </em>
    </footer>
  );
}
