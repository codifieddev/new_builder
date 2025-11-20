import moongose, { Document, Model, Schema, Types } from "mongoose";
import bcrypt from "bcrypt";

export interface IMembership {
  tenantId: Types.ObjectId;
  role: string;
  createdAt?: Date;
}

const MembershipSchema = new Schema<IMembership>({
  tenantId: { type: Schema.Types.ObjectId, ref: "Tenant", required: true },
  role: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export interface IUser {
  name?: string;
  email: string;
  passwordHash?: string;
  isGlobalAdmin?: boolean;
  memberships?: IMembership[];
  profile?: Record<string, any>;
  createdAt?: Date;
  createdBy?: Types.ObjectId;
  deleted?: boolean;
  refreshToken?: string
}

export interface IUserDocument extends IUser, Document {
  _id: Types.ObjectId;
}

export interface IUserModel extends Model<IUserDocument> {}

const UserSchema = new Schema<IUserDocument>(
  {
    name: String,
    email: { type: String, required: true },
    passwordHash: String,
    isGlobalAdmin: { type: Boolean, default: false },
    memberships: [MembershipSchema],
    profile: Object,
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: Schema.Types.ObjectId, ref: "User" },
    deleted: { type: Boolean, default: false },
    refreshToken: { type: String }
  },
  { timestamps: true }
);

export interface IRole {
  name?: string;
  permissions: string[];
  description?: string;
  isSystem?: boolean;
}

export interface IRoleDocument extends IRole, Document {
  _id: Types.ObjectId;
}

export interface IRoleModel extends Model<IRoleDocument> {}

const RoleSchema = new Schema({
  name: { type: String, required: true, unique: true },
  permissions: [String], // permission keys e.g. 'pages.create'
  description: String,
  isSystem: { type: Boolean, default: true }, // system roles seeded
});

UserSchema.index({ email: 1 }, { unique: true });

export const User =
  (moongose.models.User as IUserModel) ||
  moongose.model<IUserDocument, IUserModel>("User", UserSchema);

export const Role =
  (moongose.models.Role as IRoleModel) ||
  moongose.model<IRoleDocument, IRoleModel>("Role", RoleSchema);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("passwordHash")) return next();
  const salt = await bcrypt.genSalt(10);
  this.passwordHash = await bcrypt.hash(this.passwordHash!, salt);
  next();
});
