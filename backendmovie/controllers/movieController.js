const Movie = require("../models/movieModels.js")

function listMovies(req, res) {

    return res.json(Movie.getAllMovies());
}

function addMovie(req, res) {
    const { title, director, year } = req.body || {};
        if (!title || !director || !year) {
            return res.status(400).json({error: "All fields are required"});
        }

        Movie.createMovie(title, director, year);
        return res.status(201).json({message: "Movie added"})
}

function getMovie(req, res) {
    const movie = Movie.getMovieById(
        req.params.id
    );
    if (!movie) {
        return res.status(404).json({
            error: "Movie not found"
        });
    }
    return res.json(movie);
}

function updateMovie(req, res) {
    const { title, director, year } = req.body || {};
    if (!title || !director || !year) {
        return res.status(400).json({error: "All fields are required."})
    }
    const updated = Movie.updateMovieById(req.params.id, title, director, year);
    if (!updated) return res.status(404).json({error: "Movie not found"});
    return res.json(Movie.getMovieById(req.params.id));
}

function deleteMovie(req, res) {
    const deleted = Movie.deleteMovieById(req.params.id);
    if (!deleted) {
        return res.status(404).json({error: "Movie not found"});
    }
    return res.status(204).send();
}

function searchMovies(req, res) {
    const searchTerm = req.query.title || "";
    if (!searchTerm.trim()) {
        return res.status(400).json({ error: "Search query is required" });
    }
    const results = Movie.searchMoviesByTitle(searchTerm.trim());

    if (results.length === 0) {
        return res.status(404).json({ message: "No movies found matching your search" });
    }
    
    return res.json(results);
}

module.exports = {listMovies, addMovie, getMovie, updateMovie, deleteMovie, searchMovies};