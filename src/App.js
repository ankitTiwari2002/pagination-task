import { useEffect, useState } from "react";
import ProductCard from "./component/ProductCard";
import "./styles.css";

const PAGE_Size = 6;

export default function App() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrPage] = useState(0);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/products");
    const json = await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalProducts = products.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_Size);
  const start = currentPage * PAGE_Size;
  const end = start + PAGE_Size;

  const handlePageChange = (n) => {
    setCurrPage(n);
  };
  const handleRemoveCart = (id) => {
    const updated = products.filter((p) => p.id != id);
    setProducts(updated);
  };

  return !products.length ? (
    <h1>Loading...</h1>
  ) : (
    <div className="App">
      <h1>Pagination</h1>
      <div className="product-container">
        {products.slice(start, end).map((p) => (
          <div>
            <button onClick={() => handleRemoveCart(p.id)}>❌</button>
            <ProductCard key={p.id} image={p.thumbnail} title={p.title} />
          </div>
        ))}
      </div>
      <div className="pagination-container">
        {[
          ...Array(noOfPages)
            .keys()
            .map((n) => (
              <span
                className="page-number"
                key={n}
                onClick={() => handlePageChange(n)}
              >
                {n}
              </span>
            )),
        ]}
      </div>
    </div>
  );
}
