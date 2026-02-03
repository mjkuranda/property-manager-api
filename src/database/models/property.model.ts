import mongoose, { Model } from 'mongoose';
import { propertySchema } from '../schemas/property.schema';
import { PropertyDocument } from '../documents/property.document';
import { ModelName } from '../model-names';

export const propertyModel: Model<PropertyDocument> = mongoose.model<PropertyDocument>(ModelName.Property, propertySchema);