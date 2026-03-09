import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '../../env/.env')
});

export const ENV = {
  base_url: process.env.base_url as string
};
