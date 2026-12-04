let gobalerrors = (err, req, res, next) => {
  console.log(err.stack);
  res.status(500).json({ msg: "something went wrong ❌" });
  next();
}
module.exports = gobalerrors

