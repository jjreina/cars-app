import "./style.css";

const container = document.querySelector("#app");

const render = async () => {
  const respone = await fetch("http://localhost:3000/cars");
  const cars = await respone.json();

  cars.forEach((car) => {
    const p = document.createElement("p");
    p.textContent = `${car.id} ${car.make} ${car.model} ${car.year} ${car.price}`;
    container.append(p);
  });
};

render();
