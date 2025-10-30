import { google } from 'googleapis';
import readline from 'readline';

// Reemplaza con tus claves reales de Google Cloud
const CLIENT_ID = 'TU_YOUTUBE_CLIENT_ID';
const CLIENT_SECRET = 'TU_YOUTUBE_CLIENT_SECRET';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
const REDIRECT_URI = 'http://localhost';

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);

const SCOPES = ['https://www.googleapis.com/auth/youtube.upload'];

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
});

console.log('\n🔗 Abre esta URL en tu navegador y acepta el acceso:\n');
console.log(authUrl);
console.log('\nDespués de aceptar, copia el "code" que aparece en la URL.\n');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Pega aquí el código: ', async (code) => {
  try {
    const { tokens } = await oauth2Client.getToken(code);
    console.log('\n✅ Tu REFRESH TOKEN es:\n');
    console.log(tokens.refresh_token);
    console.log('\nGuárdalo en tu archivo .env o en GitHub Secrets como YOUTUBE_REFRESH_TOKEN');
  } catch (err) {
    console.error('Error obteniendo token:', err.message);
  }
  rl.close();
});
