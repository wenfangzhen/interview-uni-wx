import mongoose from 'mongoose'

const accountingRecordSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  note: {
    type: String,
    trim: true,
    maxlength: 200
  },
  date: {
    type: Date,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
})

// 索引
accountingRecordSchema.index({ userId: 1, date: -1 })
accountingRecordSchema.index({ userId: 1, type: 1 })
accountingRecordSchema.index({ userId: 1, category: 1 })

const AccountingRecord = mongoose.model('AccountingRecord', accountingRecordSchema)

export default AccountingRecord