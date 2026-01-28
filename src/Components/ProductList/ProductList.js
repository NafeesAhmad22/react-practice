import Products from "./Products";

let products = [
  {
    pId: 1,
    pName: "Product 1",
    description: "This is the first product",
    isAvailable: true,
    image: "./images/bottle.avif",
    price: 110,
  },
  {
    pId: 2,
    pName: "Product 2",
    description: "This is the second product",
    isAvailable: false,
    image: "./images/earbuds.avif",
    price: 120,
  },
];

const ProductList = () => {
  return (
    <div className="mx-4">
      <ul className="list-group shadow">
        <Products
          id={products[0].pId}
          name={products[0].pName}
          desc={products[0].description}
          price={products[0].price}
          image={products[0].image}
          availability={products[0].isAvailable}
        ></Products>
        <Products
          id={products[1].pId}
          name={products[1].pName}
          desc={products[1].description}
          price={products[1].price}
          image={products[1].image}
          availability={products[1].isAvailable}
        ></Products>
      </ul>
    </div>
  );
};

export default ProductList;
