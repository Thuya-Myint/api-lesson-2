import { Book } from "../models/book.model.js"


export const findBookByAuthor = async (author) => {
  const foundBook = await Book.find({ author: author })
  return foundBook
}
export const findBookByTitle = async (title) => {
  const foundBook = await Book.findOne({ title: title })
  return foundBook
}

export const deleteBook = async (id) => {
  const deletedBook = await Book.findByIdAndDelete(id, { new: true })
  return deletedBook
}
export const findBookById = async (id) => {
  const foundBook = await Book.findById(id)
  return foundBook
}

export const updateBook = async (id, payload) => {
  const updatedBook = await Book.findByIdAndUpdate(id, payload, { new: true })
  return updatedBook
}

export const getAllBook = async () => {
  const allBooks = await Book.find({})
  return allBooks
}

export const createBook = async (payload) => {
  const createdBook = await Book.create(payload)
  return createdBook
}


