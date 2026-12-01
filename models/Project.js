import mongoose, { Schema } from "mongoose";

// Create the Project Schema
const projectSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    user: {
        type: Schema.Types.ObjectId, //stores the unique identifier of a MongoDB document—in this case, a User document
        ref: "User",
        required: true,
    },
});

// create the Project Model
const Project = mongoose.model("Project", projectSchema);

export default Project;
