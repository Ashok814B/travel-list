export function Item({ itemObj, onDeleteItem, onToggleItems }) {
  return (
    <li>
      {/* {itemObj.description} */}
      <input
        checked={itemObj.packed}
        type="checkbox"
        value={itemObj.packed}
        onChange={() => {
          onToggleItems(itemObj.id);
        }}
      />
      <span style={itemObj.packed ? { textDecoration: "line-through" } : {}}>
        {itemObj.quantity} {itemObj.description}
      </span>
      <button onClick={() => onDeleteItem(itemObj.id)}>❌</button>
    </li>
  );
}
