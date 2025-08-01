import { ErrorRequestHandler, Request, Response, NextFunction } from "express";

const errorMiddleware = (err: ErrorRequestHandler, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    error: err
  })
  next()
}

export default errorMiddleware