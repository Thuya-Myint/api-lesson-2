import { json } from "express"
import { createBook, deleteBook, findBookByAuthor, findBookById, findBookByTitle, getAllBook, updateBook } from "../services/book.service.js"




export const findBookByTitleController = async (req, res) => {
  try {
    const { title } = req.params
    const foundBook = await findBookByTitle(title)
    if (!foundBook) {
      return res.status(400).json({
        success: false,
        message: `book with title ${title} not found`,
        data: null
      })
    }
    res.status(200).json({
      success: true,
      message: `book with title ${title} retrieved`,
      data: foundBook
    })
  } catch (error) {
    console.log(error)
    res.status(500).json({
      success: false,
      message: error,
      data: null
    })
  }
}

export const deleteBookController = async (req, res) => {
  try {
    const { id } = req.params
    const foundBook = await findBookById(id)
    if (!foundBook) {
      return res.status(400).json({
        success: false,
        message: "book not found",
        data: null
      })
    }
    const deletedBook = await deleteBook(id)
    if (!deletedBook) {
      return res.status(400).json({
        success: false,
        message: "failed to delete",
        data: null
      })
    }
    res.status(200).json({
      success: true,
      message: "successfully deleted",
      data: deletedBook
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error,
      data: null
    })
  }
}

export const updateBookController = async (req, res) => {
  try {
    const { id } = req.params
    const foundBook = await findBookById(id)
    if (!foundBook) {
      return res.status(400).json({
        success: false,
        message: "book not found",
        data: null
      })
    }
    const updatedBook = await updateBook(id, req.body)
    if (!updatedBook) {
      return res.status(400).json({
        success: false,
        message: "failed to update",
        data: null
      })
    }
    res.status(200).json({
      success: true,
      message: "successfully updated",
      data: updatedBook
    })
  } catch (error) {
    // console.log("error updateBookController()", error)
    res.status(500).json({
      success: false,
      message: error,
      data: null
    })
  }
}

export const getAllBookController = async (req, res) => {
  try {
    const { author } = req.query
    let books = []
    if (author) {
      books = await findBookByAuthor(author)
    } else {
      books = await getAllBook()
    }

    res.status(200).json({
      success: true,
      message: `total ${books ? books.length : 0} book retrieved!`,
      data: books
    })
  } catch (error) {
    console.error("error getAllBookController()", error)
    res.status(500).json({
      success: false,
      message: error,
      data: null
    })
  }
}

export const createBookController = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({
        message: "invalid request body",
        success: false,
        data: null
      })
    }
    const foundBook = await findBookByTitle(req.body.title)
    if (foundBook) {
      return res.status(500).json({
        message: "book with same title already exists",
        success: false,
        data: null
      })
    }
    const createdBook = await createBook(req.body)
    console.log("createdBook ----- ", createdBook)
    if (!createdBook) {
      return res.status(400).json({
        message: createBook,
        success: false,
        data: null
      })
    }
    res.status(200).json({
      message: `[${createdBook.title}] is successfully created!`,
      success: true,
      data: createdBook
    })

  } catch (error) {
    res.status(500).json({
      message: error,
      success: false,
      data: null,

    })
  }
}