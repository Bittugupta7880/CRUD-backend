let express = require("express");
let app = express();
require("dotenv").config();
let mongoose = require("mongoose");
const cors = require("cors");

const enquryrouter = require("./App/routes/userEnquiryRouter");

// ✅ Enable CORS
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(cors({
  origin: "*"
}));
// ✅ Parse JSON
app.use(express.json());



// ✅ Routes
app.use('/enquiry/api', enquryrouter);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected!");
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error("❌ Connection error:", err));
