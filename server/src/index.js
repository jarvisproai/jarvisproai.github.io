import express from 'express';
import cors from 'cors';
import supertokens from 'supertokens-node';
import { middleware, errorHandler } from 'supertokens-node/framework/express/index.js';
import Session from 'supertokens-node/recipe/session/index.js';
import EmailPassword from 'supertokens-node/recipe/emailpassword/index.js';
import { verifySession } from 'supertokens-node/recipe/session/framework/express/index.js';
import Dashboard from 'supertokens-node/recipe/dashboard/index.js';

const appName = 'Jarvis Pro';
const apiPort = 9090;
const apiDomain = `http://localhost:${apiPort}`;
const websiteDomain = 'https://jarvisproai.github.io';
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  websiteDomain,
];

supertokens.init({
  framework: 'express',
  supertokens: {
    connectionURI: 'https://st-dev-3446d281-a9a5-11f0-b742-815fe1883234.aws.supertokens.io',
    apiKey: 'wZCn7=0mbI5e-H8XIQjLt7Sxln',
  },
  appInfo: {
    appName,
    apiDomain,
    websiteDomain,
    apiBasePath: '/auth',
    websiteBasePath: '/auth',
  },
  recipeList: [
    EmailPassword.init(),
    Session.init({
      cookieSameSite: 'none',
      cookieSecure: true,
    }),
    Dashboard.init({
      admins: [
        "rids3d@gmail.com",
      ],
    }),
  ],
});

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      // Allow explicit list and any localhost / 127.0.0.1 origin with any port
      if (
        allowedOrigins.includes(origin) ||
        /^http:\/\/localhost:\d+$/.test(origin) ||
        /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['content-type', ...supertokens.getAllCORSHeaders()],
    credentials: true,
  })
);

// Handle preflight
app.options('*', cors());

// IMPORTANT: CORS should be before the below line.
app.use(middleware());

// Health check
app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

// Optional: root info route
app.get('/', (_req, res) => {
  res.type('text/plain').send('SuperTokens API running. Use /auth/* endpoints.');
});

// Optional: suppress favicon.ico 404 noise
app.get('/favicon.ico', (_req, res) => {
  res.status(204).end();
});

// Protected sample route
app.post('/like-comment', verifySession(), (req, res) => {
  const userId = req.session.getUserId();
  res.json({ status: 'LIKED', by: userId });
});

// Add this AFTER all your routes
app.use(errorHandler());

// Your own error handler (optional)
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(apiPort, '0.0.0.0', () => {
  console.log(`API running on ${apiDomain}`);
});


