import moongoose from "mongoose"
import bcrypt from "bcryptjs"
import JWT from "jsonwebtoken";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  Email: {
    type: String,
    required: true,
    unique: true,
    validate(value) {
      if (!value.endsWith("@gmail.com")) {
        throw new Error("Please enter valid gmail");
      }
    },
  },

  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 6,
    validate(value) {
      if (value.toLowerCase() === "password") {
        throw new Error("Password can't be 'password'");
      }
    },
  },

  tokens: [
    {
      token: {
        type: String,
        required: true,
      },
    },
  ],
});

export default UserSchema;