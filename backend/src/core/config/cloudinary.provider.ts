import { Provider } from '@nestjs/common';
import { CloudinaryConfig } from './cloudinary.config';

export const CloudinaryProvider: Provider = {
  provide: 'CLOUDINARY',
  useFactory: (config: CloudinaryConfig) => config.instance,
  inject: [CloudinaryConfig],
};
