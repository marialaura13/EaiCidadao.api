module.exports = {
    presets: [
        [
            '@babel/preset-env',
            {
                targets: {
                    node: 'current'
                }
            }
        ],
        '@babel/preset-typescript'
    ],
    plugins: [
        ['module-resolver', {
            alias: {
                '@config': './src/config',
                '@entity': './src/entity',
                '@controllers': './src/controllers',
                "@routes": "./src/routes",
                "@interfaces": "./src/@interfaces",
                "@types": "./src/@types",
                "@middlewares": "./src/middlewares",
                "@errors": "./src/erros",
                "@services": "./src/services",
                "@view": "./src/view",
            }
        }]
    ],
    ignore: [
        '**/*.spec.ts'
    ]
}