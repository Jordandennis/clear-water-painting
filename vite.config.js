import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  // Without this the warranty form would build fine but post nowhere.
  if (command === 'build' && !env.VITE_WARRANTY_API_URL) {
    throw new Error(
      'VITE_WARRANTY_API_URL is not set. Use the ApiEndpoint output of the aws/warranty-form stack, ' +
      'e.g. VITE_WARRANTY_API_URL=https://<id>.execute-api.<region>.amazonaws.com/warranty npm run build',
    )
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
  }
})
