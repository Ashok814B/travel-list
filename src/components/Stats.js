export default function Stats({ items }) {
  if (!items.length) {
    return (
      <p className="stats">
        <em>Start adding items to your Packing List 🚀</em>
      </p>
    );
  }
  const numitems = items.length;
  const numpacked = items.filter((item) => item.packed === true).length;
  const percentage = Math.round((numpacked / numitems) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got Everything, Ready to go ✈️"
          : `You have ${numitems} items on your list, and you already packed you ${numpacked} (${percentage} %)`}
      </em>
    </footer>
  );
}
