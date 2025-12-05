import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import config from "./utils/config.js";
import generalRoutes from "./routes/general.routes.js";
import wikiRoutes from "./routes/wiki.routes.js";

const app = express();

app.use(cors(config.corsOptions));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (config.nodeEnv === "development") {
    app.use(morgan("dev"));
} else {
    app.use(morgan("tiny"));
}

app.use("/", generalRoutes);
app.use("/api", wikiRoutes);

app.listen(config.port, () => {
    console.log(`Server is live running on port ${config.port}`);
});
