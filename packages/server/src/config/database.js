import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

/**
 * 连接 MongoDB 数据库
 */
export const connectDatabase = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    })

    console.log(`MongoDB 连接成功: ${conn.connection.host}`)
  } catch (error) {
    console.error(`MongoDB 连接失败: ${error.message}`)
    process.exit(1)
  }
}
