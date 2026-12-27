const path = require('path');
const {getDefaultConfig} = require('expo/metro-config');

const root = path.resolve(__dirname, '..');
const config = getDefaultConfig(__dirname);

// The app uses the library from the folder above, straight from its sources. An app that installs
// appdimens-react-native from npm needs none of this.
config.watchFolders = [path.join(root, 'src')];
config.resolver.nodeModulesPaths = [path.join(__dirname, 'node_modules')];
const resolve = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, name, platform) => {
  const match = /^appdimens-react-native(?:\/(.+))?$/.exec(name);
  if (match) {
    const module = match[1];
    const inSource = ['resize', 'units', 'custom'];
    const folder = !module ? '' : inSource.includes(module) ? module : `strategies/${module}`;
    return {type: 'sourceFile', filePath: path.join(root, 'src', folder, 'index.ts')};
  }
  return (resolve ?? context.resolveRequest)(context, name, platform);
};

module.exports = config;
