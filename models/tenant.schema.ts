import moongose, { Document, Model, Schema, Types } from "mongoose";

export type TenantType = "franchise" | "business";

export interface ITenant {
  _id?: Types.ObjectId;
  name?: string;
  type?: TenantType;
  parentTenant?: Types.ObjectId;
  metadata?: Record<string, any>;
  createdAt?: Date;
  createdBy?: Types.ObjectId;
  deleted: boolean;
  deletedAt: Date;
}
export interface ITenantDocument extends ITenant, Document {
  _id: Types.ObjectId;
}
export interface ITenantModel extends Model<ITenantDocument> {}

const TenantSchema = new Schema<ITenantDocument>(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["franchise", "business"], required: true },
    parentTenant: {
      type: moongose.Schema.Types.ObjectId,
      ref: "Tenant",
      default: null,
      index: true,
    }, // franchise -> business
    metadata: { type: Object, default: {} },
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: moongose.Schema.Types.ObjectId, ref: "User" },
    deleted: { type: Boolean, default: false },
    deletedAt: Date,
  },
  { timestamps: true }
);

TenantSchema.index({ type: 1, name: 1 });

export const Tenant =
  (moongose.models.Tenant as ITenantModel) ||
  moongose.model<ITenantDocument, ITenantModel>("Tenant", TenantSchema);
