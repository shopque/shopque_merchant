import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig = {
  basePath: '/merchant',
  images: {
    domains: ["via.placeholder.com", "gratisography.com", "ids.si.edu"],
  },
  sassOptions: {
    includePaths: [path.join(__dirname, 'src')],
  },
  webpack(config) {
    config.resolve.alias['@'] = path.join(__dirname, 'src');
    return config;
  },
};

export default nextConfig;
