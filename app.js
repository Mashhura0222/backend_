const express = require("express");
const dotenv = require("dotenv");
const { sequelize, Customer, Car } = require("./model");
const setupSwagger = require("./swagger/swagger");
const cors = require("cors");
const UserRouter = require('./routes/user.route');  

const CustomerRouter=require("./routes/customer.route")
const CarRouter=require("./routes/car.route")
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
  origin: "*",
}));


app.use("/api", UserRouter);
app.use('/api',CustomerRouter)
app.use('/api',CarRouter)
setupSwagger(app);

const PORT = process.env.PORT || 3000;

sequelize.sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  });
  // .catch((error) => {
  //   console.error("Database connection error:", error);
  // });