// Controller function for GET request
exports.getHome = (req, res) => {
  res.send('Hello World!');
};

// Controller function for POST request
exports.postTest = (req, res) => {
  const data = req.body;
  res.json({
    message: 'Data received successfully',
    receivedData: data
  });
};