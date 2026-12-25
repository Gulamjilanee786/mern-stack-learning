import mongoose from "mongoose";

//* user schema

const userSchema = new mongoose.Schema(
  {
    //full_name
    full_name: {
      type: String,
      required: [true, "full name is required"],
      minLength: [2, "at least 2 char, required"],
      maxLength: 100,
    },
    //email
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "user already exists"],
    },
    //password
    password: {
      type: String,
      required: [true, "password is required"],
    },
    //phone
    phone: {
      type: String,
      default: null,
    },
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active",
    },
  },
  {
    timestamps: true,
  },
);

//* user model
const User = mongoose.model("user", userSchema);

export default User;