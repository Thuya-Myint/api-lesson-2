import express from 'express'
import { createBookController, deleteBookController, findBookByTitleController, getAllBookController, updateBookController } from '../controllers/book.controller.js'
import { upload } from '../middlewares/multer.js'

export const bookRoutes = express.Router()

bookRoutes.get("/", getAllBookController)
bookRoutes.post("/", upload.single("file"), createBookController)
bookRoutes.patch("/:id", upload.single("file"), updateBookController)
bookRoutes.delete("/:id", deleteBookController)
bookRoutes.get("/:title", findBookByTitleController)

