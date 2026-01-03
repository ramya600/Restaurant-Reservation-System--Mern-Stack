
import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({ path: "./config.env" });

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`SERVER HAS STARTED ON PORT ${PORT}`);
});
