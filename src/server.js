import express from "express";
import routes from "./routes.js";

// COMMENTS WRITTEN TO HELP WITH UNDERSTANDING (its not chatgpt)

const app = express();

// global middleware to read json requests
app.use(express.json());

// routes middleware
app.use('/api', routes)

// fallback middleware to not found routes (404)
app.use((req, res) => {
  res.status(404).json({error: "Route not found"})
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
