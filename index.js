import express from "express";

var app = express();
var PORT = process.env.port || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "hello from kubernetes container!",
    service: "hello-node",
    pod: process.env.POD_NAME || "unknown",
    time: new Date().toISOString(),
  });
});

app.get("/readyz", (req, res) => res.status(200).send("ready"));

app.get("/healthz", (req, res) => res.status(200).send("ok"));

app.listen(PORT, () => {
  console.log(`example listening on port ${PORT}`);
});
