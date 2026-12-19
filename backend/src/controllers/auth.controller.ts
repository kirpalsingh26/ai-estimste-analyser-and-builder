import { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';
import User from '../models/User';

import dotenv from 'dotenv';
dotenv.config();

const getJwtSecret = (): string => process.env.JWT_SECRET || 'supersecretjwtkeychangeinproduction';
const getFrontendUrl = (): string => process.env.FRONTEND_URL || 'http://localhost:5173';

// Generate JWT token
const generateToken = (id: string): string => {
  return jwt.sign({ id }, getJwtSecret(), { expiresIn: '30d' });
};

// Local Register User
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      return next(new Error('Please provide name, email, and password.'));
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      return next(new Error('User already exists.'));
    }

    const user = new User({
      name,
      email,
      password,
    });

    await user.save();

    const token = generateToken(user._id.toString());

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        company: user.company,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Local Login User
export const login = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate('local', { session: false }, (err: any, user: any, info: any) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      res.status(400);
      return next(new Error(info ? info.message : 'Invalid credentials.'));
    }

    const token = generateToken(user._id.toString());

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        company: user.company,
      },
    });
  })(req, res, next);
};

// Get current user profile
export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401);
      return next(new Error('Not authorized.'));
    }

    const user = await User.findById((req.user as any)._id);
    if (!user) {
      res.status(404);
      return next(new Error('User not found.'));
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        company: user.company,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Update profile details
export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401);
      return next(new Error('Not authorized.'));
    }

    const user = await User.findById((req.user as any)._id);
    if (!user) {
      res.status(404);
      return next(new Error('User not found.'));
    }

    const { name, company, avatar, plan, credits } = req.body;

    if (name) user.name = name;
    if (company !== undefined) user.company = company;
    if (avatar) user.avatar = avatar;
    if (plan) user.plan = plan;
    if (credits !== undefined) user.credits = credits;

    await user.save();

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits,
        company: user.company,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Google Callback redirect
export const googleCallback = (req: Request, res: Response) => {
  if (!req.user) {
    return res.redirect(`${getFrontendUrl()}/login?error=Google auth failed`);
  }
  const token = generateToken((req.user as any)._id.toString());
  res.redirect(`${getFrontendUrl()}/login?token=${token}`);
};

// Apple Callback redirect
export const appleCallback = (req: Request, res: Response) => {
  if (!req.user) {
    return res.redirect(`${getFrontendUrl()}/login?error=Apple auth failed`);
  }
  const token = generateToken((req.user as any)._id.toString());
  res.redirect(`${getFrontendUrl()}/login?token=${token}`);
};
