export function calcAgent({ a, b, operation }) {
  const x = BigInt(a);
  const y = BigInt(b);

  switch (operation) {
    case "add":
      return (x + y).toString();
    case "subtract":
      return (x - y).toString();
    case "multiply":
      return (x * y).toString();
    case "divide":
      if (y === 0n) throw new Error("Cannot divide by zero");
      return (x / y).toString();
    default:
      throw new Error("Invalid operation");
  }
}
