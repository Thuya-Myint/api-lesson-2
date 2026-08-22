import dotenv from 'dotenv'
dotenv.config()

export const config = {
  port: process.env.PORT,
  mongoURL: process.env.MONGOURL,
  supabaseUrl: process.env.SUPABASEURL,
  supabasePubKey: process.env.SUPABASEPUBKEY
}