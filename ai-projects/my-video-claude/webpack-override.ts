import type { WebpackOverrideFn } from "@remotion/bundler";

export const webpackOverride: WebpackOverrideFn = (currentConfiguration) => {
  return {
    ...currentConfiguration,
    module: {
      ...currentConfiguration.module,
      rules: [
        ...(currentConfiguration.module?.rules?.filter(
          (rule) => {
            if (typeof rule === 'object' && rule !== null && 'test' in rule) {
              return rule.test?.toString() !== /\.css$/i.toString();
            }
            return true;
          }
        ) ?? []),
        {
          test: /\.css$/i,
          use: [
            require.resolve("style-loader"),
            require.resolve("css-loader"),
            require.resolve("postcss-loader"),
          ],
        },
      ],
    },
  };
};
