const mongoose = require("mongoose");

const bookschema = new mongoose.Schema({
    Bookname: String,
    Author: String,
    Category: String,
    Price: Number,
    Quantity: Number,
    bookImage: String,
    ip: String
});

module.exports = mongoose.model("BookCollection", bookschema);