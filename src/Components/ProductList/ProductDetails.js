import { useState } from "react";
import Button from "./Button";

let style = {
  padding: "0px 20px",
  fontSize: "12px",
};

const ProductDetails = (props) => {
  let badgeClass = "badge ms-3 ";
  badgeClass += props.availability ? "bg-success" : "bg-danger";

  let formattedProductCount = () => {
    return productCount > 0 ? productCount : "Zero";
  };

  let [productCount, setProductcount] = useState(0);

  let incrementButton = () => {
    setProductcount(++productCount);
    return productCount;
  };

  let decrementButton = () => {
    setProductcount(--productCount);
    return productCount;
  };

  return (
    <div className="d-flex align-items-center justify-content-start mt-1">
      <h6 className="font-weight-bold my-2 me-3">${props.price}</h6>
      <Button eventHandler={decrementButton}>-</Button>
      <span style={style}>{formattedProductCount()}</span>
      <Button eventHandler={incrementButton}>+</Button>
      <span className={badgeClass}>
        {props.availability ? "Available" : "Unavailable"}
      </span>
    </div>
  );
};

export default ProductDetails;
