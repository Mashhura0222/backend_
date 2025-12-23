const { Router } = require("express");
const router = Router();
const UserController = require("../controllers/user.controller");

/**
 * @swagger
 * tags:
 *   name: User
 *   description: Foydalanuvchi boshqaruvi
 */

/**
 * @swagger
 * /api/postUser:
 *   post:
 *     summary: Yangi foydalanuvchi yaratish
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *               password:
 *                 type: string
 *                 format: password
 *               phone_number:
 *                 type: string
 *               email:
 *                 type: string
 *               customer_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Foydalanuvchi yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Foydalanuvchi allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
router.post("/postUser", UserController.createUser);
/**
 * @swagger
 * /api/getUser:
 *   get:
 *     tags: [User]
 *     summary: Get all user
 *     responses:
 *       200:
 *        description: List of user
 *       500:
 *        description: Server error
 *
 */
router.get("/getUser", UserController.getUser);
/**
 * @swagger
 * /api/searchUser:
 *   get:
 *    tags: [User]
 *    summary: Search user by name or email
 *    parameters:
 *      - in: query
 *        name: query
 *        schema:
 *         type: string
 *        required: true
 *        description: Search query for user name or email
 *    responses:
 *      200:
 *        description: List of user matching the search query
 *      400:
 *        description: Search query is reqiured
 *      500:
 *        description: Server error
 */

router.get("/searchUser", UserController.searchUser);

/**
 * @swagger
 * /api/getById/{id}:
 *   get:
 *     tags: [User]
 *     summary: Get user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User details
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.get("/getById/:id", UserController.getUserById);

/**
 * @swagger
 * /api/update/{id}:
 *   put:
 *     tags: [User]
 *     summary: Update user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userName:
 *                 type: string
 *               password:
 *                 type: string
 *               email:
 *                 type: string
 *               customer_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: User updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.put("/update/:id", UserController.updateUser);

/**
 * @swagger
 * /api/delete/{id}:
 *   delete:
 *     tags: [User]
 *     summary: Delete user by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: User ID
 *     responses:
 *       204:
 *         description: User deleted
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.delete("/delete/:id", UserController.deleteUser);

module.exports = router;
