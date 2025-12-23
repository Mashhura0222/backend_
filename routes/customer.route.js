const express = require('express');
const router = express.Router();

const customerController = require("../controllers/customer.controller");

/**
 * @swagger
 * tags:
 *   - name: Customers
 *     description: Mijoz boshqaruvi
 */

/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Yangi mijoz yaratish
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object 
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               address: 
 *                 type: string
 *     responses:
 *       201:
 *         description: Mijoz yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Mijoz allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
router.post('/customers', customerController.createCustomer);

/**
 * @swagger
 * /api/getCustomers:
 *   get: 
 *     tags: [Customers]
 *     summary: Get all customers
 *     responses: 
 *       200:
 *         description: List of customers
 *       500:
 *         description: Server error
 */
router.get("/getCustomers", customerController.getCustomers);

/**
 * @swagger
 * /api/searchCustomer:
 *   get:
 *     tags: [Customers]
 *     summary: Search customer by name or email
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for customer name or email
 *     responses: 
 *       200: 
 *         description: List of customers matching the search query
 *       400: 
 *         description: Search query is required
 *       500: 
 *         description: Server error 
 */
router.get("/searchCustomer", customerController.searchCustomer);

/**
 * @swagger
 * /api/getByIdCustomer/{id}:
 *   get:
 *     tags: [Customers]
 *     summary: Get customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer details
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.get("/getByIdCustomer/:id", customerController.getCustomerById);

/**
 * @swagger
 * /api/updateCustomer/{id}:
 *   put:
 *     tags: [Customers]
 *     summary: Update customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.put("/updateCustomer/:id", customerController.updateCustomer);

/**
 * @swagger
 * /api/deleteCustomer/{id}:
 *   delete:
 *     tags: [Customers]
 *     summary: Delete Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       204:
 *         description: Customer deleted
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Server error
 */
router.delete("/deleteCustomer/:id", customerController.deleteCustomer);

module.exports = router;