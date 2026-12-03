import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim:true,
    match: [/.+@.+\..+/, "Must match an email address!"],
  },

  password: {
    type: String,
    required: true,    
    minlength: 8,
  }
});

// hash user password
// pre("save"): runs this function before saving the user in MongoDB
userSchema.pre("save", async function () {

  // Hash password only when it exists and is new or modified
  if (this.password && (this.isNew || this.isModified("password"))) {
    const saltRounds = 10; //sets the cost of the hash process.
    this.password = await bcrypt.hash(this.password, saltRounds); //generate the password hash
  }
});

// Compare entered password with encrypted password
// password: password that the user types when logging in
// this.password: encrypted password that is stored in MongoDB
userSchema.methods.isCorrectPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

// create the User Model
const User = mongoose.model("User", userSchema);

export default User;
