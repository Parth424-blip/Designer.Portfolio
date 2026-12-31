import { spawn } from 'node:child_process'
import http from 'node:http'

const host = '127.0.0.1'
const port = 5173

const checkServer = () =>
  new Promise((resolve) => {
    const request = http.get(
      { host, port, path: '/', timeout: 1000 },
      (response) => {
        response.resume()
        resolve(response.statusCode !== undefined)
      },
    )

    request.on('timeout', () => {
      request.destroy()
      resolve(false)
    })
    request.on('error', () => resolve(false))
  })

const serverRunning = await checkServer()

if (serverRunning) {
  console.log(`Vite is already running at http://${host}:${port}/`)
  process.exit(0)
}

const vite = spawn(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  ['vite', '--host', host, '--port', String(port), '--strictPort'],
  { stdio: 'inherit' },
)

vite.on('exit', (code) => {
  process.exitCode = code ?? 0
})
