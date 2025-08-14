import mongoose from "mongoose";
import {registerModel} from './authentication/auth.module';
import bcrypt from 'bcryptjs';


const db = mongoose.connect('mongodb://127.0.0.1:27017/Task-Management-System', {})
    .then(async () => {
        const adminData = {
            name: 'nisha',
            email: 'nisha@gmail.com',
            password: '123',
            phone: '1234567891',
            gender: 'female',
            city: 'surat',
            state: 'gujarat',
            DOB: '12/4/1999'
        };
        const exist = await registerModel.findOne({ email: adminData.email });
        if (exist) {
            console.log('admin already exist!');
            return;
        };
        const saltRouter = 10;
        const hashPassword = await bcrypt.hash(adminData.password, saltRouter);
        const user = new registerModel({
            role: 'admin',
            name: adminData.name,
            email: adminData.email,
            password: hashPassword,
            phone: adminData.phone,
            gender: adminData.gender,
            city: adminData.city,
            state: adminData.state,
            DOB : adminData.DOB
        });
        await user.save();
        console.log('DB connect');
    })
    .catch((err) => console.log(err));

export default db;
