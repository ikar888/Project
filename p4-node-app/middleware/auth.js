import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
  // const authHeader = req.headers.authorization;
  // const token = authHeader?.split(" ")[1];
  const token = req.cookies?.jwt;

  if(!token)
    return res.status(401).json({
      message: 'No token provided'
  });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.payload = payload;
    next();
  } catch (error) {
    next(error);
  }
};

export default auth;