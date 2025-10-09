let express = require("express");
let app = express();
require("dotenv").config();
let mongoose = require("mongoose");
const cors = require("cors");

const enquryrouter = require("./App/routes/userEnquiryRouter");

// ✅ Allowed origins (local + deployed frontend)
const allowedOrigins = [
  "http://localhost:5173",
  "https://crud-revision.onrender.com"
];

// ✅ Enable CORS dynamically
app.use(cors({
  origin: function(origin, callback) {
    // allow requests with no origin (Postman, curl, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = "CORS policy does not allow this origin.";
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ✅ Parse JSON
app.use(express.json());

// ✅ Routes
app.use('/enquiry/api', enquryrouter);

// ✅ Connect to MongoDB and start server
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB Connected!");
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error("❌ Connection error:", err));
