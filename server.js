// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ================= APP INIT =================
const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// ================= MONGODB CONNECTION =================
mongoose.connect("mongodb://127.0.0.1:27017/mydb")
.then(() => console.log("MongoDB Connected ✅"))
.catch(err => console.log(err));

// ================= SCHEMA =================
const ItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true   // 🔥 prevents duplicate emails
    }
});

// ================= MODEL =================
const Item = mongoose.model("Item", ItemSchema);

// ================= ROUTES =================

// GET all students
app.get("/get", async (req, res) => {
    try {
        const data = await Item.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST add student
app.post("/add", async (req, res) => {
    try {
        let { name, age, course, email } = req.body;

        // ================= VALIDATION =================
        if (!name || !age || !course || !email) {
            return res.json({ message: "All fields are required ⚠️" });
        }

        // Convert age to number
        age = Number(age);

        // Check duplicate email
        const existingUser = await Item.findOne({ email });

        if (existingUser) {
            return res.json({ message: "Already Registered ❌" });
        }

        // Save data
        const newItem = new Item({
            name,
            age,
            course,
            email
        });

        await newItem.save();

        res.json({ message: "Registered Successfully ✅" });

    } catch (err) {

        // Handle duplicate error (extra safety)
        if (err.code === 11000) {
            return res.json({ message: "Email already exists ❌" });
        }

        res.status(500).json({ error: err.message });
    }
});

// ================= START SERVER =================
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000 🚀");
});