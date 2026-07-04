import { routes } from "@/shared/routes";
import { Link } from "react-router-dom";

export function Products() {
  return (
    <div>
      <div>
        Товар 1<br />
        <Link to={`/products/1`}>Перейти на товар</Link>
      </div>
      <div>
        Товар 2<br />
        <Link to={`/products/2`}>Перейти на товар</Link>
      </div>
    </div>
  );
}
