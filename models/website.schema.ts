import mongoose, { Model, Schema, Types, Document } from "mongoose";

// ---------- INTERFACE ----------
export interface IWebsite {               // optional during creation
  name?: string;
  domain: string[];                    // list of domains
  tenantId: Types.ObjectId;
  tenantType: "franchise" | "business";
  ownerUserId: Types.ObjectId;
  settings?: Record<string, any>;
  createdAt?: Date;
  createdBy?: Types.ObjectId;
  deleted?: boolean;
}


export interface IWebsiteDocument extends IWebsite, Document {
     _id: Types.ObjectId;
}


export interface IWebsiteModel extends Model<IWebsiteDocument> {}


const WebsiteSchema = new Schema<IWebsiteDocument>(
  {
    name: { type: String, required: true },

    domain: {
      type: [String],               
      required: true,
      default: [],
    },

    tenantId: {
      type: Schema.Types.ObjectId,
      ref: "Tenant",
      required: true,
    },

    tenantType: {
      type: String,
      enum: ["franchise", "business"],
      required: true,
    },

    ownerUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    settings: { type: Object, default: {} },

    createdAt: { type: Date, default: Date.now },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    deleted: { type: Boolean, default: false },
  },
  { timestamps: true } 
);

WebsiteSchema.index({ tenantId: 1, tenantType: 1 });

export const Website =
  (mongoose.models.Website as IWebsiteModel) ||
  mongoose.model<IWebsiteDocument, IWebsiteModel>("Website", WebsiteSchema);


