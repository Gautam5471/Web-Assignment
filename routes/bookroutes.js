const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");
const upload = require("../middleware/upload");

router.get("/", bookController.home);

router.get("/getdata", bookController.getBooks);

router.get("/insertdata", bookController.insertPage);
router.get("/search", bookController.searchBook);

router.post(
    "/createdata",
    upload.single("bookImage"),
    bookController.createbooks
);

router.get("/edit/:userid", bookController.editPage);

router.post(
    "/update/:userid",
    upload.single("bookImage"),
    bookController.updatebook
);

router.get("/delete/:id", bookController.deletebook);

module.exports = router;
