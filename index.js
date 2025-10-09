let express = require("express");
let app = express();
require("dotenv").config();
let mongoose = require("mongoose");
const cors = require("cors");

const enquryrouter = require("./App/routes/userEnquiryRouter");

// ✅ Enable CORS for both localhost (dev) and deployed frontend
app.use(cors({
  origin: [
    "http://localhost:5173",               // local dev
    "https://crud-revision.onrender.com"  // deployed frontend
  ],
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
