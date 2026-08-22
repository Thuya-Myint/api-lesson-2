import { createClient } from '@supabase/supabase-js'

let supabaseClient

export const createSupabaseClient = async (url, key) => {
  try {
    supabaseClient = await createClient(url, key)
    console.log("supabase client is successfully created")
  } catch (error) {
    console.log("failed to create supabase client", error)
  }
}

export const deleteFile = async (filePath = null) => {
  try {
    if (!filePath) return

    const { data, error } = await supabaseClient.storage.from("book-cover").remove([`${filePath}`])
    if (error) {
      return console.log("failed to remove file", error)
    }
    console.log(data)
    return data

  } catch (error) {
    console.log("error deleting file", error)
  }
}
export const uploadFile = async (file) => {
  try {
    if (!file) return
    const filename = Date.now() + file.originalname
    // console.log("file body", file)

    const { data, error } = await supabaseClient.storage.from("book-cover").upload(filename, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    })
    if (error) {
      return console.log("error uploading file", error)
    }

    const { data: publicUrl } = await supabaseClient.storage.from("book-cover").getPublicUrl(filename)

    const uploadedFileUrl = {
      ...data,
      ...publicUrl,
    }
    // console.log("public url", uploadedFileUrl)
    return uploadedFileUrl

  } catch (error) {
    console.log("upload file error", error)
    return null
  }
}