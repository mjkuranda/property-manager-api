/**
 * Composition root: registers all dependencies with the tsyringe container
 * and exposes resolved singletons. reflect-metadata must be loaded before
 * this module (e.g. in server.ts or by importing this file).
 */
import 'reflect-metadata';
import { container, Lifecycle } from 'tsyringe';
import { PropertyRepository } from './database/repositories/property.repository';
import { propertyModel } from './database/models/property.model';
import { PropertyService } from './services/property.service';
import { MongoService } from './services/mongo.service';
import { WeatherStackService } from './services/weather-stack.service';
import { PROPERTY_MODEL } from './di/tokens';
import type { Model } from 'mongoose';
import type { PropertyDocument } from './database/documents/property.document';

// Register value (mongoose model) and all injectable classes as singletons
container.register<Model<PropertyDocument>>(PROPERTY_MODEL, { useValue: propertyModel });
container.register(PropertyRepository, { useClass: PropertyRepository }, { lifecycle: Lifecycle.Singleton });
container.register(MongoService, { useClass: MongoService }, { lifecycle: Lifecycle.Singleton });
container.register(WeatherStackService, { useClass: WeatherStackService }, { lifecycle: Lifecycle.Singleton });
container.register(PropertyService, { useClass: PropertyService }, { lifecycle: Lifecycle.Singleton });

export { container };

export const mongoService = container.resolve(MongoService);
export const propertyService = container.resolve(PropertyService);
