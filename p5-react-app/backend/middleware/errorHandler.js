const globalErrorHandler = (error, req, res, next) => {
  console.error('error: ', error);
    res.status(500).json({
    message: "Internal Error"
  });
};

export default globalErrorHandler;