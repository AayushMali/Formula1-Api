import express from "express";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(bodyParser.urlencoded({ extended: true }));
const port = 3000;

const API_URL = "https://api.jolpi.ca/ergast/f1";

app.get("/", async (req, res) => {
  try {
    res.render("index.ejs", { driverResult: null });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.render("index.ejs", { driverResult: null });
  }
});

app.get("/driver", async (req, res) => {
  try {
    const driver = await axios.get(API_URL + "/2025/driverstandings.json");
    const allDrivers =
      driver.data.MRData.StandingsTable.StandingsLists[0].DriverStandings;
    console.log(allDrivers);
    res.render("Drivers.ejs", { Drivers: allDrivers });
  } catch (error) {
    console.error(error.message);
    res.render("index.ejs", { driverResult: null });
  }
});

app.post("/driverDetail", async (req, res) => {
  try {
    const driver = req.body.input;
    const driverResult = await axios.get(
      API_URL + "/2025/drivers/" + driver + ".json"
    );
    console.log(driverResult.data);
    const driverData = driverResult.data.MRData.DriverTable.Drivers[0];
    res.render("index.ejs", { driverResult: driverData });
  } catch (error) {
    console.error(error.message);
    res.render("index.ejs", { driverResult: null });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
