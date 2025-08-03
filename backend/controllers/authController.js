const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }

  res.status(200).json({ name: 'Nithin V', email });
};

module.exports = { loginUser };
