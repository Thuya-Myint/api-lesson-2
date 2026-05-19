import express from 'express'
import { createBookController, deleteBookController, findBookByTitleController, getAllBookController, updateBookController } from '../controllers/book.controller.js'

export const bookRoutes = express.Router()

bookRoutes.get("/", getAllBookController)
bookRoutes.post("/", createBookController)
bookRoutes.patch("/:id", updateBookController)
bookRoutes.delete("/:id", deleteBookController)
bookRoutes.get("/:title", findBookByTitleController)

