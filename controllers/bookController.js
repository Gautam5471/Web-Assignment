const book = require("../models/book");

const bookController = {

    home: (req, res) => {
        res.render("home");
    },

    getBooks: async (req, res) => {
        const allbooks = await book.find();
        res.render("book", { allbooks });
    },

    insertPage: (req, res) => {
        res.render("book_form");
    },

    createbooks: async (req, res) => {

        const data = {
            Bookname: req.body.Bookname,
            Author: req.body.Author,
            Category: req.body.Category,
            Price: req.body.Price,
            Quantity: req.body.Quantity,
            ip: req.ip,
            bookImage: req.file ? req.file.filename : ""
        };

        await book.create(data);

        res.redirect("/getdata");
    },

    editPage: async (req, res) => {
        const data = await book.findById(req.params.userid);
        res.render("edit", { data });
    },

    updatebook: async (req, res) => {

        const updatedData = {
            Bookname: req.body.Bookname,
            Author: req.body.Author,
            Category: req.body.Category,
            Price: req.body.Price,
            Quantity: req.body.Quantity
        };

        if (req.file) {
            updatedData.bookImage = req.file.filename;
        }

        await book.findByIdAndUpdate(
            req.params.userid,
            updatedData,
            { new: true }
        );

        res.redirect("/getdata");
    },

    deletebook: async (req, res) => {
        await book.findByIdAndDelete(req.params.id);
        res.redirect("/getdata");
    },


    searchBook: async (req, res) => {

    const searchText = req.query.book;

    const books = await book.find({
        Bookname: { $regex: searchText, $options: "i" }
    });

    res.render("search", {
        books,
        searchText
    });
},

};

module.exports = bookController;