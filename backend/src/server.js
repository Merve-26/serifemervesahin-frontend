
import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";
import dns from "node:dns";


dns.setServers(["8.8.8.8"]);
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET tanımlı değil");
}

if (!process.env.JWT_EXPIRES_IN) {
  throw new Error("JWT_EXPIRES_IN tanımlı değil");
}

try {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`API: http://localhost:${PORT}`);
  });
} catch (err) {
  console.error("Bağlanılamadı:", err.message);
  process.exit(1);
}
