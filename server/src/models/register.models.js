import mongoose from "mongoose"
import bcrypt from "bcrypt"
const RegisterSchema=new mongoose.Schema({
    name:{
            type:String,
            required:[true,"name is required"],

    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        lowercase:true,
        match: [
                /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
                "Only Gmail addresses are allowed"
  ],
            trim:true,
            
    },
   password: {
    type: String,
    required: [true, "Password is required"],
    validate: {
        validator: function (value) {
            return value.trim().length > 0;
        },
        message: "Password cannot be empty"
    },
    set(value) {
        return bcrypt.hashSync(value, 10);
    }
}
    

})

const user=mongoose.model("user",RegisterSchema)
export default user;