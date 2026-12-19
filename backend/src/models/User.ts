import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  appleId?: string;
  avatar?: string;
  plan: 'free' | 'starter' | 'pro' | 'business';
  credits: number;
  company?: string;
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String },
    googleId: { type: String, sparse: true },
    appleId: { type: String, sparse: true },
    avatar: { type: String },
    plan: { type: String, enum: ['free', 'starter', 'pro', 'business'], default: 'free' },
    credits: { type: Number, default: 38 },
    company: { type: String },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving if it has been modified
UserSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password!, salt);
    next();
  } catch (err: unknown) {
    next(err as mongoose.CallbackError);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

export default mongoose.model<IUser>('User', UserSchema);
