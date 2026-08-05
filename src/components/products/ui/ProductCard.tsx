import { Link } from "react-router-dom";

export function ProductCard() {
  return (
    <div>
      Товар 1<br />
      <Link to={`/products/1`}>Перейти на товар</Link>
    </div>
  );
}
