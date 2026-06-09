import mongoose from "mongoose";

const Schema = mongoose.Schema;

const MessageSchema = new Schema(
  {
    body: String,
    id: Number,
    username: String,
    roomId: String,
  },
  { timestamps: true },
);

MessageSchema.query.byRoomId = function (roomId) {
  return this.where({ roomId: new RegExp(roomId, "i")});
}

const Message =
  mongoose.models.Message || mongoose.model("Message", MessageSchema);

export default Message;
