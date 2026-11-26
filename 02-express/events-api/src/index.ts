import express from "express";
import eventRouter from "./routes/events.router";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/events", eventRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
