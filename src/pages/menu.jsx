import foods from "../data/food";

function Menu() {
  return (
    <div>
      <h1>Menu Rendang Minangkabau</h1>

      {foods.map((food) => (
        <div key={food.id}>
          <h2>{food.name}</h2>
          <img src={food.image} alt={food.name} width="200" />
          <p>{food.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Menu;