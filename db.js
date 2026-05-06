const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://himakr1015_db_user:WGFi5xpBCTTuuLNe@cluster0.d0h1lln.mongodb.net/campusconnectdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));