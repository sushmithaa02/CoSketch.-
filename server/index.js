// const express = require("express");
// const mongoose = require("mongoose");
// const app = express();
// const http = require("http");
// const cors = require("cors");
// const cron = require('node-cron');
// require("dotenv").config();
// const { MONGODB_URI, PORT } = process.env;

// const authRoute = require("./routes/authRoutes");
// const boardRoute = require("./routes/boardRoutes");
// const userRoute = require("./routes/userRoutes");

// const { verifyAuthHeaderAndRole } = require("./middlewares/authMiddlewares");
// const Roles = require("./constants/Roles");

// const { initSocket } = require("./handler/socketHandler");
// const { processCacheToDBStoreForBoardElements } = require("./utils/cronjobs");
// const swaggerUi = require('swagger-ui-express');
// const swaggerSpec = require("./swagger");

// const server = http.createServer(app);

// app.use(cors({
//   origin: ["http://localhost:3000"],
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true,
// }));

// mongoose
//   .connect(MONGO_URL, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })

// //   mongoose.connect(process.env.MONGO_URI)
// //   .then(() => console.log("✅ Connected to MongoDB Atlas"))
// //   .catch((err) => console.log("❌ MongoDB Connection Error:", err));
// //   const mongoose = require("mongoose");
// // require("dotenv").config();

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected successfully");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection failed:", err);
//   });


//   // .then(() => console.log("MongoDB is connected successfully"))
//   // .catch((err) => console.error(err));

// setTimeout(() => {
//   initSocket(server); // Initialize socket.io
// }, 1000)

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("Hello server is working");
// });

// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// app.use("/", authRoute);
// app.use("/board", boardRoute) // Todo: Authentication to be added after Auth Implementation on UI side: verifyAuthHeaderAndRole([Roles.USER]),
// app.use("/user", userRoute)

// /*
//   Testing route for authentication header
// */
// app.post("/test", verifyAuthHeaderAndRole([Roles.USER]), async (req, res) => {
//   return res.json({ message: 'success'});
// })

// cron.schedule('*/30 * * * * *', () => {
//   processCacheToDBStoreForBoardElements();
// });

// server.listen(PORT, () => {
//   console.log("server is running on port", PORT);
// });
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const http = require("http");
const cors = require("cors");
const cron = require("node-cron");
require("dotenv").config();

const { MONGODB_URI, PORT } = process.env;

const authRoute = require("./routes/authRoutes");
const boardRoute = require("./routes/boardRoutes");
const userRoute = require("./routes/userRoutes");

const { verifyAuthHeaderAndRole } = require("./middlewares/authMiddlewares");
const Roles = require("./constants/Roles");

const { initSocket } = require("./handler/socketHandler");
const { processCacheToDBStoreForBoardElements } = require("./utils/cronjobs");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const server = http.createServer(app);

// ---------------------- CORS ----------------------
app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ---------------------- MongoDB Connection ----------------------
console.log("📌 Connecting to MongoDB...");

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
  });

// ---------------------- Socket Setup ----------------------
setTimeout(() => {
  initSocket(server);
}, 1000);

app.use(express.json());

// ---------------------- Routes ----------------------
app.get("/", (req, res) => {
  res.send("🚀 Server is working!");
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/", authRoute);
app.use("/board", boardRoute); 
app.use("/user", userRoute);

// ---------------------- Testing Route ----------------------
app.post("/test", verifyAuthHeaderAndRole([Roles.USER]), async (req, res) => {
  return res.json({ message: "success" });
});

// ---------------------- Cron Job ----------------------
cron.schedule("*/30 * * * * *", () => {
  processCacheToDBStoreForBoardElements();
});

// ---------------------- Start Server ----------------------
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
