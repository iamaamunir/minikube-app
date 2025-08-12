import express from 'express'
const app = express();
app.get("/", (req, res) => res.send("Hello from Minikube assignment!. This is week 4 assignment from uptick talent fellowship 4.0"));
app.listen(3000, () => console.log("Server running on port 3000"));
