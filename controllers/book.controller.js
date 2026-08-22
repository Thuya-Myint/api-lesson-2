import { json } from "express"
import { createBook, deleteBook, findBookByAuthor, findBookById, findBookByTitle, getAllBook, updateBook } from "../services/book.service.js"
import { deleteFile, uploadFile } from "../storage/supabse.js"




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
    const reqBody = req.body
    const foundBook = await findBookById(id)
    if (!foundBook) {
      return res.status(400).json({
        success: false,
        message: "book not found",
        data: null
      })
    }
    if (reqBody?.filePath) {
      console.log("file path", reqBody.filePath)
      const data = await deleteFile(reqBody.filePath)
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
    console.log("error deleteBookController()", error)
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
    const file = req.file

    if (!foundBook) {
      return res.status(400).json({
        success: false,
        message: "book not found",
        data: null
      })
    }

    let uploadedFile
    if (foundBook?.coverPhoto) {
      await deleteFile(foundBook.coverPhoto.filePath)
    }
    if (file) {
      uploadedFile = await uploadFile(req.file)
      if (!uploadFile) return res.status(500).json({
        message: "Failed to upload file",
        success: false,
        data: null
      })
    }
    const modifiedBodyWithouFile = {
      ...req.body
    }
    const modifiedBodyWithFile = {
      ...req.body,
      coverPhoto: {
        filePath: uploadedFile?.path,
        publicUrl: uploadedFile?.publicUrl
      }
    }
    const updatedBook = await updateBook(id, req.file ? modifiedBodyWithFile : modifiedBodyWithouFile)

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
    console.log("error updateBookController()", error)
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

    console.log(req.body)
    let uploadedFile
    if (req.file) {
      uploadedFile = await uploadFile(req.file)
      if (!uploadFile) return res.status(500).json({
        message: "Failed to upload file",
        success: false,
        data: null
      })
    }

    const modifiedBodyWithouFile = {
      ...req.body
    }
    const modifiedBodyWithFile = {
      ...req.body,
      coverPhoto: {
        filePath: uploadedFile?.path,
        publicUrl: uploadedFile?.publicUrl
      }
    }

    // console.log("body", modifiedBody)
    const createdBook = await createBook(req.file ? modifiedBodyWithFile : modifiedBodyWithouFile)
    // console.log("createdBook ----- ", createdBook)
    if (!createdBook) {
      return res.status(400).json({
        message: "Failed to create book",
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
    console.log("error createBookController()", error)
    res.status(500).json({
      message: error,
      success: false,
      data: null,
    })
  }
}