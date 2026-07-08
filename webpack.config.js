import path from "node:path";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import CssMinimizerPlugin from "css-minimizer-webpack-plugin";
import "webpack-dev-server";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import ReactRefreshTypescript from "react-refresh-typescript";
import TerserPlugin from "terser-webpack-plugin";

// In Node.js versions prior to native support for import.meta.dirname,
// derive __dirname from import.meta.url.
// (Node 20.11+ supports import.meta.dirname and import.meta.filename.)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default (_, argv = {}) => {
  const isProd = argv.mode === "production";
  return {
    mode: isProd ? "production" : "development",
    entry: "./src/app/index.tsx",
    // entry: {
    //   index: "./src/index.js",
    //   test: "./src/test.js",
    // },
    devtool: isProd ? "source-map" : "eval-cheap-module-source-map",
    devServer: {
      hot: true,
      static: "./dist",

      /* proxy starts  */
      historyApiFallback: true, //это для роутинга
      port: 8080,
      proxy: [
        {
          context: ["/api"],
          target: "https://dummyjson.com",
          changeOrigin: true,
          pathRewrite: {
            "^/api": "",
          },

          cookieDomainRewrite: "",
          cookiePathRewrite: "/",
        },
      ],
      /* proxy ends  */
    },
    plugins: [
      new HtmlWebpackPlugin({
        // title: "TESTTTTTT",
        template: "./index.html",
        minify: isProd
          ? {
              collapseWhitespace: true,
              removeComments: true,
            }
          : false,
      }),
      ...(!isProd ? [new ReactRefreshWebpackPlugin()] : []),
      ...(isProd ? [new MiniCssExtractPlugin()] : []),
    ],

    output: {
      filename: "main.js",
      // filename: "bundle.js",
      // filename: "[name].bundle.js",
      path: path.resolve(__dirname, "dist"),
      publicPath: "/", //это для роутинга
      clean: true,
    },
    // optimization: {
    //   runtimeChunk: "single",
    // },
    module: {
      rules: [
        {
          test: /\.tsx?$/,
          // use: "ts-loader",
          use: {
            loader: "ts-loader",
            options: {
              transpileOnly: !isProd,
              getCustomTransformers: !isProd
                ? () => ({
                    before: [ReactRefreshTypescript()],
                  })
                : undefined,
            },
          },
          exclude: /node_modules/,
        },
        {
          test: /\.css$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
            "postcss-loader",
          ],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif)$/i,
          type: "asset/resource",
        },
      ],
    },
    resolve: {
      extensions: [".tsx", ".ts", ".js"],
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    optimization: {
      minimizer: isProd ? [new CssMinimizerPlugin(), new TerserPlugin()] : [],
    },
  };
};
