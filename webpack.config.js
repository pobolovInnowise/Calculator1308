// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'production',


    entry: './client/client.js',


    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
        publicPath: '/dist/',
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: 'index.html',
        }),
    ],

    resolve: {
        extensions: ['.js'],

        alias: {
            '@receiver': path.resolve(__dirname, 'receiver/'),
            '@invoker': path.resolve(__dirname, 'invoker/'),
            '@commands': path.resolve(__dirname, 'commands/'),
        },
    },


    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env'],
                    },
                },
            },
        ],
    },
};