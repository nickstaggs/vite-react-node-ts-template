import { defineConfig } from 'vite'
import { VitePluginNode } from 'vite-plugin-node'

export default defineConfig({
    server: {
        port: 8081,
        strictPort: true,
    },
    plugins: [
        VitePluginNode({
            adapter: 'express',
            appPath: './app.ts',
            exportName: 'app',
            tsCompiler: 'esbuild',
            outputFormat: 'esm',
        }),
    ],
    ssr: { target: 'node' },
    build: {
        ssr: './server.ts',
        outDir: 'dist',
        rollupOptions: {
            input: './server.ts',
            output: {
                format: 'esm',
                entryFileNames: 'server.mjs',
            },
        },
    },
})
