import { routes } from "@/shared/routes";
import { Link, useParams } from "react-router-dom";

export function Product() {
  const { id } = useParams();
  return <div>Product {id}</div>;
}
