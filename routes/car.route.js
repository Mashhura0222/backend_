const carController=require("../controllers/car.controller");
const express=require("express");
const { route } = require('./customer.route');
const router=express.Router()


/**
 * @swagger
 * tags:
 *   name: Car
 *   description: Mashinalarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /api/postCar:
 *   post:
 *     summary: Yangi mashinalarni ro'yxatdan o'tkazish
 *     tags: [Car]
 *     description: Yangi mashinalarni kiritish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: 
 *             type: object
 *             properties:
 *               title: 
 *                 type: string
 *                 description: Mashinalarni yagona title
 *               model: 
 *                 type: string
 *                 description: Mashinalar modeli
 *               description: 
 *                 type: string
 *                 description: Mashinalar modeli haqida ma'lumot
 *               color:
 *                 type: string
 *                 description: Mashinalar rangi
 *               horsePower:
 *                 type: number 
 *                 description: Mashinalarni ot kuchi
 *               charging: 
 *                 type: string
 *                 description: Mashinalarni quvvat manbayi
 *               carType: 
 *                 type: string
 *                 description: Mashinalar turi
 *               weight:
 *                 type: number
 *                 description: Mashina og'irligi
 *               gasoline:
 *                 type: string
 *                 description: Yoqilg'i sarfi
 *               price:
 *                 type: number
 *                 description: Mashinalar narxi
 *               yearMachine:
 *                 type: number
 *                 description: Mashinani ishlab chiqarilgan yili
 *     responses:
 *       '201':
 *         description: Mashinalar muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
router.post("/postCar", carController.createCar);
/**
 * @swagger
 * /api/getCars:
 *   get:
 *     summary: Barcha mashinalarni olish
 *     tags: [Car]
 *     description: Barcha mashinalar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Mashinalar ro'yxati muvaffaqiyatli olindi
 *       '500':
 *         description: Ichki server xatosi
 */

router.get("/getCars",carController.getCar)

/**
 * @swagger
 * /api/getCarById/{id}:
 *   get:
 *     summary: ID bo'yicha mashinani olish
 *     tags: [Car]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Mashina ID raqami
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli topildi
 *       '404':
 *         description: Mashina topilmadi
 */
router.get("/getCarById/:id",carController.getCarById);


/**
 * @swagger
 * /api/updatedCar/{id}:
 *   put:
 *     summary: Mashinani yangilash
 *     tags: [Car]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Mashina ID raqami
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli yangilandi
 *       '404':
 *         description: Mashina topilmadi
 */
router.put("/updatedCar/:id",carController.updateCar);
/**
 * @swagger
 * /api/deletedCar/{id}:
 *   delete:
 *     summary: Mashinani o'chirish
 *     tags: [Car]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Mashina ID raqami
 *     responses:
 *       '200':
 *         description: Mashina muvaffaqiyatli o'chirildi
 *       '404':
 *         description: Mashina topilmadi
 */
router.delete("/deletedCar/:id", carController.deleteCar);

/**
 * @swagger
 * /api/searchCar:
 *   get:
 *     summary: Mashinalarni qidirish
 *     tags: [Car]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Qidiruv so'rovi
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari
 */
router.get("/searchCar", carController.searchCar);
module.exports=router