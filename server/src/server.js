import express from "express";
import cors from "cors";
import morgan from "morgan";
import routes from "./routes.js";

import { errorHandler, notFound } from "./middleware.js";
import { pool } from "./db.js";

const app = express();

app.use(cors()); 
app.use(express.json()); 
app.use(morgan("dev"));  

app.use("/api", routes);  

app.use(notFound); 
app.use(errorHandler);  


(async () => {
  try {    
    const conn = await pool.getConnection();
    console.log("MySQL Connected as ID", conn.threadId); 
    conn.release(); 

    const PORT = process.env.PORT || 4000;  
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MySQL:", err.message);
    process.exit(1); 
  }
})();
