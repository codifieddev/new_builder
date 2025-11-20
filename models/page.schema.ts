import mongoose, { Model, Schema, Types, Document } from "mongoose";
import { TenantType } from "./tenant.schema";

export type StatusType = "draft" | "archieved" | "published";

export interface IPage {
  websiteId: Types.ObjectId;
  tenantId: Types.ObjectId;
  tenantType: TenantType;
  slug: string;
  title: String;
  content: Record<string, any>; // JSON structure for builder/editor
  status: StatusType;
  createdAt: Date;
  createdBy: Types.ObjectId;
  updatedAt: Date;
  updatedBy: Types.ObjectId;
  deleted: boolean;
}

export interface IPageDocument extends IPage, Document {
  _id: Types.ObjectId;
}

export interface IPageModel extends Model<IPageDocument> {}

const PageSchema = new Schema<IPageDocument>(
  {
    websiteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Website",
      required: true,
    },
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },
    tenantType: {
      type: String,
      enum: ["franchise", "business"],
      required: true,
    },
    slug: { type: String, required: true },
    title: String,
    content: Object, // JSON structure for builder/editor
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    updatedAt: Date,
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

PageSchema.index({ websiteId: 1, slug: 1 }, { unique: true });
PageSchema.index({ tenantId: 1, tenantType: 1 });
export const Page =
  (mongoose.models.Page as IPageModel) ||
  mongoose.model<IPageDocument, IPageModel>("Page", PageSchema);
