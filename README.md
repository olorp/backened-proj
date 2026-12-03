# Movie Management REST API

## Brief Description
A catalogue app built with Node.js, Express, and SQLite for managing a movie collection; supports CRUD operations and haas a title-based search function.
**Remember to run 'npm install' in the terminal before running for the first time!!!**

## Technologies Used
* **Runtime:** Node.js 
* **Framework:** Express.js
* **Language:** JavaScript

## Database Used
* **SQLite** (stored locally at './config/movies.db')

## Database Structure / Main Data Model
* **Table:** 'movies'

{AI used for table graphics}
| Column | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `INTEGER` | `PRIMARY KEY` | Auto-incrementing unique movie ID |
| `title` | `TEXT` | `NOT NULL` | Movie title |
| `director` | `TEXT` | `NOT NULL` | Director's name |
| `year` | `TEXT` | `NOT NULL` | Release year |

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/movies` | Retrieve all movies |
| `POST` | `/api/movies` | Add a new movie (`title`, `director`, `year`) |
| `GET` | `/api/movies/search?q=<term>` | Search movies by title (`404` if none found) |
| `GET` | `/api/movies/:id` | Retrieve a single movie by ID |
| `PUT` | `/api/movies/:id` | Update a movie by ID |
| `DELETE` | `/api/movies/:id` | Delete a movie by ID |
