const express = require("express");

const server = express();
const mongoose=require('mongoose')
var cors = require('cors')

let movieRoutes=require('./routes/movie')

// key = VjoO0j4oNwMrnM4I
// connection string = mongodb+srv://shahd01278039699:VjoO0j4oNwMrnM4I@cluster0.7jcfh7w.mongodb.net/movieDB?retryWrites=true&w=majority&appName=Cluster0

// Improved connection with better options
const mongoURI = `mongodb+srv://shahd01278039699:VjoO0j4oNwMrnM4I@cluster0.7jcfh7w.mongodb.net/movieDB?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    family: 4
}).then(()=>{
    console.log('Connected To DB Successfully');
}).catch((err)=>{
    console.log(`Error connecting to DB: ${err.message}`);
});

server.use(cors())
server.use(express.json());
server.use('/movie',movieRoutes)


server.listen(3000, () => {
  console.log("server Listening on port 3000");
});