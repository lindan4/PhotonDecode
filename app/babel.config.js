module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "expo-router/babel",
      // NOTE: 'react-native-reanimated/plugin' must be the last plugin.
      "react-native-reanimated/plugin",
    ],
  };
};
