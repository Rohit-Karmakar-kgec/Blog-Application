import dotenv from "dotenv";
dotenv.config(); // ✅ loads env vars

import("./server.js"); // dynamic import runs AFTER dotenv.config()