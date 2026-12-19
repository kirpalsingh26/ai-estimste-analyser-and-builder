import { Request, Response, NextFunction } from 'express';
import passport from 'passport';

export const protect = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate('jwt', { session: false }, (err: any, user: any, info: any) => {
    if (err) {
      console.error('Auth middleware error:', err);
      return next(err);
    }
    if (!user) {
      console.warn('Auth middleware unauthorized, info:', info);
      return res.status(401).json({ error: 'Not authorized to access this resource. Please sign in.' });
    }
    req.user = user;
    next();
  })(req, res, next);
};

export default protect;
