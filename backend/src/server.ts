import "dotenv/config";
import app from "./app";
import { startAutoSyncScheduler } from "./lib/autoSync";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  startAutoSyncScheduler();
});
