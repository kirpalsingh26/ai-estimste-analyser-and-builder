import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt, VerifiedCallback } from 'passport-jwt';
import { Strategy as GoogleStrategy, Profile as GoogleProfile, VerifyCallback as GoogleVerifyCallback } from 'passport-google-oauth20';
import AppleStrategy from 'passport-apple';
import { Request } from 'express';
import dotenv from 'dotenv';
import User from '../models/User';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkeychangeinproduction';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const BACKEND_URL = process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5001}`;

// Local Strategy
passport.use(
  new LocalStrategy(
    {
      usernameField: 'email',
      passwordField: 'password',
    },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });
        if (!user) {
          return done(null, false, { message: 'Invalid email or password.' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
          return done(null, false, { message: 'Invalid email or password.' });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// JWT Strategy
passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        (req: Request) => {
          let token = null;
          if (req && req.cookies) {
            token = req.cookies['token'];
          }
          return token;
        },
      ]),
      secretOrKey: JWT_SECRET,
    },
    async (jwtPayload: { id: string }, done: VerifiedCallback) => {
      try {
        const user = await User.findById(jwtPayload.id);
        if (user) {
          return done(null, user);
        }
        return done(null, false);
      } catch (err) {
        return done(err, false);
      }
    }
  )
);

// Google Strategy
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

if (googleClientId && googleClientId !== 'your-google-client-id') {
  passport.use(
    new GoogleStrategy(
      {
        clientID: googleClientId,
        clientSecret: googleClientSecret || '',
        callbackURL: `${BACKEND_URL}/api/auth/google/callback`,
        proxy: true,
      },
      async (accessToken: string, refreshToken: string, profile: GoogleProfile, done: GoogleVerifyCallback) => {
        try {
          const email = profile.emails && profile.emails[0] ? profile.emails[0].value : '';
          
          if (!email) {
            return done(new Error('Google profile did not contain email address.'));
          }

          // Check if user exists by googleId
          let user = await User.findOne({ googleId: profile.id });
          if (user) {
            return done(null, user);
          }

          // Check if user exists by email
          user = await User.findOne({ email });
          if (user) {
            user.googleId = profile.id;
            if (profile.photos && profile.photos[0] && !user.avatar) {
              user.avatar = profile.photos[0].value;
            }
            await user.save();
            return done(null, user);
          }

          // Create new user
          const avatarUrl = profile.photos && profile.photos[0] ? profile.photos[0].value : undefined;
          user = new User({
            name: profile.displayName || profile.name?.givenName || 'Google User',
            email: email,
            googleId: profile.id,
            avatar: avatarUrl,
          });
          await user.save();
          done(null, user);
        } catch (err: unknown) {
          done(err as Error);
        }
      }
    )
  );
} else {
  console.log('Google OAuth strategy not configured. Set GOOGLE_CLIENT_ID in your .env file.');
}

// Apple Strategy
const appleClientId = process.env.APPLE_CLIENT_ID;
const appleTeamId = process.env.APPLE_TEAM_ID;
const appleKeyId = process.env.APPLE_KEY_ID;
const applePrivateKeyPath = process.env.APPLE_PRIVATE_KEY_PATH;

interface AppleProfile {
  id: string;
}

type PassportDoneCallback = (err: Error | null, user?: unknown) => void;

if (appleClientId && appleClientId !== 'your-apple-client-id') {
  try {
    passport.use(
      new AppleStrategy(
        {
          clientID: appleClientId,
          teamID: appleTeamId || '',
          keyID: appleKeyId || '',
          privateKeyLocation: applePrivateKeyPath || '',
          callbackURL: `${BACKEND_URL}/api/auth/apple/callback`,
          passReqToCallback: true,
        },
        async (req: Request, accessToken: string, refreshToken: string, idToken: string, profile: AppleProfile, done: PassportDoneCallback) => {
          try {
            // Apple profile details are only sent on the FIRST login
            // They arrive in req.body.user as a JSON string
            let name = 'Apple User';
            let email = '';

            if (req.body && req.body.user) {
              const userObj = typeof req.body.user === 'string' ? JSON.parse(req.body.user) : req.body.user;
              if (userObj.name) {
                name = `${userObj.name.firstName || ''} ${userObj.name.lastName || ''}`.trim() || 'Apple User';
              }
              email = userObj.email;
            }

            // Extract email from JWT idToken if not in body
            if (!email && idToken) {
              const parts = idToken.split('.');
              if (parts[1]) {
                const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
                email = payload.email;
              }
            }

            const appleId = profile ? profile.id : '';

            if (!email) {
              return done(new Error('Apple Sign-In did not provide an email address.'));
            }

            // Check if user exists by appleId
            let user = await User.findOne({ appleId });
            if (user) {
              return done(null, user);
            }

            // Check if user exists by email
            user = await User.findOne({ email });
            if (user) {
              user.appleId = appleId;
              await user.save();
              return done(null, user);
            }

            // Create new user
            user = new User({
              name,
              email,
              appleId,
            });
            await user.save();
            done(null, user);
          } catch (err: unknown) {
            done(err as Error);
          }
        }
      )
    );
  } catch (err) {
    console.error('Failed to configure Apple Strategy:', err);
  }
} else {
  console.log('Apple Sign-In strategy not configured. Set APPLE_CLIENT_ID in your .env file.');
}
