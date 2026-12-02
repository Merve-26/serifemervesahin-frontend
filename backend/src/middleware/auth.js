
import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const authorization = req.headers.authorization;

  if (
    typeof authorization !== "string" ||
    !authorization.startsWith("Bearer ")
  ) {
    return res.status(401).json({
      error: { message: "Unauthorized" }
    });
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    return res.status(401).json({
      error: { message: "Unauthorized" }
    });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (!payload.sub) {
      return res.status(401).json({
        error: { message: "Unauthorized" }
      });
    }

    req.user = { id: payload.sub };
    next();
  } catch (err) {
    return res.status(401).json({
      error: { message: "Unauthorized" }
    });
  }
}
