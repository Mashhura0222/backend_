const { Car }=require("../model");
const { validateCar }=require("../validation/car.validation");
const {Op}=require("sequelize")


exports.createCar = async (req, res) => {
  const { error } =   validateCar
(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const car = await Car.create(req.body);
    res.status(201).send(car);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.getCar = async (req, res) => {
  try {
    const cars = await Car.findAll();
    res.status(200).send(cars);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id, {
     
    });
    if (!car) return res.status(404).send("Car not found");
    res.status(200).send(car);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.updateCar = async (req, res) => {
  const { error } = validateCar(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).send("Car not found");
    await car.update(req.body);
    res.status(200).send(user);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).send("Car not found");
    await car.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};
exports.searchCar = async (req, res) => {
  try {
    console.log("Query received:", req.query.query);
    const { query } = req.query;
    if (!query) {
      return res.status(400).send("Search query is required");
    }
    const cars = await Car.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { model: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(cars);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};