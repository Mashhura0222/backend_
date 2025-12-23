const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const Car = sequelize.define("Car", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    model: {
      type: DataTypes.STRING,
      allowNull: false, 
    },
    description: {
      type: DataTypes.TEXT,  
      allowNull: true,  
    },
    color: {
      type: DataTypes.STRING,
      allowNull: true  
    },
    horsePower: {
      type: DataTypes.INTEGER,
      allowNull: true 
    },
    carType: {
      type: DataTypes.STRING,
      allowNull: true 
    },
    charging: {
      type: DataTypes.STRING,
      allowNull: true  
    },
    weight: {
      type: DataTypes.INTEGER, 
      allowNull: true 
    },
    gasoline: {
      type: DataTypes.STRING,
      allowNull: true  
    },
    yearMachine: {
      type: DataTypes.INTEGER, 
      allowNull: true 
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false  
    },
  }, );
  
  return Car;
};