# microfrontend-shell-application (Host App)

This project is the host (shell) application in a Module Federation setup.

It loads remote modules from:

- `MicroFrontend@http://localhost:3001/remoteEntry.js`

## Install

```bash
npm install
```

## Start

```bash
npm start
```

The shell runs on:

- `http://localhost:3000`

## How communication works

1. The remote app (`micro-frontend-concept`) exposes `./Button` as `MicroFrontend/Button`.
2. The host imports it using:
	- `React.lazy(() => import('MicroFrontend/Button'))`
3. At runtime, the host downloads the remote's `remoteEntry.js` and then loads the exposed module.

This is runtime integration, not build-folder copy integration.
You do not need to manually copy build files from one repo to another for local development.

## Run both projects (important)

You must start both apps during development:

1. Start remote app first on `3001`.
2. Start host app on `3000`.
3. Open `http://localhost:3000`.

## Quick start commands

From two terminals:

Terminal 1:

```bash
cd ../micro-frontend-concept
npm install
npm start
```

Terminal 2:

```bash
cd ../microfrontend-shell-application
npm install
npm start
```

## Troubleshooting

- If host cannot load remote, check `http://localhost:3001/remoteEntry.js` is accessible.
- Ensure port `3001` is used by remote and port `3000` by host.
- If remote component fails to load, check browser console for federation loading errors.