require("dotenv").config({ path: `${__dirname}/.env` });

console.log("MONGO_URI:", process.env.MONGO_URI);
console.log("PORT:", process.env.PORT);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
var cors = require('cors')

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const db = mongoose.connection;
db.on("error", (error) => console.error(error));
db.once("open", () => console.log("Connected to Database"));

// Routes
const usersRouter = require("./routes/users");
app.use("/users", usersRouter);

// Server Port
const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log("Server is running on port " + port);
});
