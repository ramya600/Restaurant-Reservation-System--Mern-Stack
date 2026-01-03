import mongoose from "mongoose";

export const dbConnection = () => {
  console.log("MONGO_URI USED:", process.env.MONGO_URI);

  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: "RESERVATIONS",
    })
    .then(() => {
      console.log("Connected to database!");
      console.log("CONNECTED DB NAME:", mongoose.connection.name);
      console.log("CONNECTED HOST:", mongoose.connection.host);
    })
    .catch((err) => console.log(`Error while connecting: ${err}`));
};
