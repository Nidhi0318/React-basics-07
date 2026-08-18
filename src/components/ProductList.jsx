import Products from "./Products";
import Card from "./Card";

function ProductList() {
  return (
    <div>
      <Products name="T-Shirt" price={345} />
      <Products name="Shoe" price={589.33} />
      <Products name="Frock" price={564.39} />

      <Card>
        <p>Keyboard: 3400.90</p>
        <button>Add to Cart</button>
      </Card>

      <Card>
        <p>Toys: 2300.80</p>
        <button>Add to Cart</button>
      </Card>

      <Card>
        <p>Cup Set: 560.70</p>
        <button>Add to Cart</button>
      </Card>
    </div>
  );
}

export default ProductList;