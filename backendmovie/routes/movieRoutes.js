const express = require("express");
const router = express.Router();
const controller = require("../controllers/movieController")

router.route("/")
    .get(controller.listMovies)
    .post(controller.addMovie)
    .put((req, res)=> res.send("Update a movie"))
    .delete((req, res)=> res.send("Delete a movie"));

router.route("/search")
    .get(controller.searchMovies);

router.route("/:id")
    .get(controller.getMovie)
    .put(controller.updateMovie)
    .delete(controller.deleteMovie)

module.exports = router;