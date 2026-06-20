const products = [
    { id: 1, name: "Laptop", price: "$999" },
    { id: 2, name: "Phone", price: "$499" },
    { id: 3, name: "Tablet", price: "$299" },
    { id: 4, name: "IPhone", price: "379$"},
  ];
  
  export default function Products() {
    return (
      <div>
        <h1>Product List</h1>
        <ul>
          {products.map(product => (
            <li key={product.id}>
              <h2>{product.name}</h2>
              <p>Price: {product.price}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }