import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username:{type:String, required:true},
    email:{type:String, required:true},
    authentication:{
        password:{type:String, required:true, select:false},
        salt:{type:String, select:false},
        sessionToken:{type:String, select:false}
    }
}) ;

export const userModel= mongoose.model('user', userSchema);

export const createUser= (userData: Record<string, any>) => userModel.create(userData);

export const getUsers= () => userModel.find();
export const getUserByEmail= (email: string) => userModel.findOne({email: email})
export const getUserBySession= (sessionToken: string) => userModel.findOne(
    {'authentication.sessionToken' : sessionToken});
export const getUserById= (id: string) => userModel.findById(id);
export const updateUserById=(id: string, update:Record<string, any>) => userModel.findByIdAndUpdate(id, update);

export const deleteUserById=(id: string) => userModel.findByIdAndDelete(id) ;