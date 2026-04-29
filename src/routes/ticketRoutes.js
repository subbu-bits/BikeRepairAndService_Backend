const express = require("express");
const { protect, requireAdmin } = require("../middleware/auth");
const {
  createTicket,
  getTickets,
  updateTicketStatus,
} = require("../controller/ticketController");

const router = express.Router();

router.use(protect); 
// all routes below require valid token
/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Ticket Management APIs
 */

/**
 * @swagger
 * /api/tickets:
 *   post:
 *     summary: Create a new ticket
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               bikeModel:
 *                 type: string
 *               issueDescription:
 *                 type: string
 *     responses:
 *       201:
 *         description: Ticket created successfully
 *       400:
 *         description: Invalid input
 */
router.post("/", createTicket);
/**
 * @swagger
 * /api/tickets:
 *   get:
 *     summary: Get tickets
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tickets
 */
router.get("/", getTickets);


/**
 * @swagger
 * /api/tickets/{id}/status:
 *   patch:
 *     summary: Update ticket status (Admin only)
 *     tags: [Tickets]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, in-progress, resolved]
 *     responses:
 *       200:
 *         description: Status updated
 *       404:
 *         description: Ticket not found
 */
router.patch("/:id/status", requireAdmin, updateTicketStatus);

module.exports = router;