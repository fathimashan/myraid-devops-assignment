const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
<title>AWS DevOps Assignment</title>
<style>
body{
  font-family:Arial,sans-serif;
  background:#f5f5f5;
  text-align:center;
  padding:50px;
}
.card{
  background:#fff;
  width:650px;
  margin:auto;
  padding:30px;
  border-radius:10px;
  box-shadow:0 0 10px rgba(0,0,0,.2);
}
</style>
</head>

<body>

<div class="card">
<h1> AWS DevOps Engineer Technical Assignment</h1>

<h2>Application Successfully Deployed</h2>

<p><b>Name:</b> Fathima Shan</p>

<p><b>Server:</b> AWS EC2 Ubuntu</p>

<p><b>Web Server:</b> Nginx Reverse Proxy</p>

<p><b>Runtime:</b> Node.js + Express</p>

<p><b>Status:</b>  Running</p>

</div>

</body>
</html>
`);
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    student: "Fathima Shan",
    application: "AWS DevOps Assignment"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
