import jwt from "jsonwebtoken";

const generateToken = (user) => {
  const { _id, tokenVersion } = user;
  return jwt.sign({ userId: _id, tokenVersion }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export default generateToken;
