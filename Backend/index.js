import dotenv from "dotenv";
dotenv.config();

import("./server.js"); // dynamic import runs AFTER dotenv.config()