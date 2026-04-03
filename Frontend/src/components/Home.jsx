import Card from "./card";
import products from "../../backend/dev-data/data.json";

const Home = () => {
  return (
    <div className="container">
      <h1>🌽 Node Farm 🥦</h1>

      <div className="cards-container">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
