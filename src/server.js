import { createApp } from "./app.js";

createApp().listen(3998, "127.0.0.1", () => {
  console.log("Vulnerable test shop on http://127.0.0.1:3998. Do not deploy.");
});
