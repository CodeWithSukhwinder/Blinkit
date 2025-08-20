
module.exports = {
    project: {
      ios: {},
      android: {},
    },
    assets: ['./src/assets/fonts/'], // Ensure your fonts are in this directory
    dependencies: {
      'react-native-vector-icons': {
        platforms: {
          ios: null, // Disable auto-linking for iOS if necessary
        },
      },
    },
    getTransformModulePath() {
      return require.resolve('react-native-typescript-transformer');
    },
    getSourceExts() {
      return ['ts', 'tsx'];
    },
  };
  