KEANE SECURITY CAMERA - FILE PACKAGE

FILES
- index.html
- netlify.toml
- package.json
- database.rules.json
- netlify/functions/config.mjs
- netlify/functions/session.mjs

GITHUB STRUCTURE
Upload the files preserving the folders exactly as shown. The two .mjs files must be inside netlify/functions/.

NETLIFY ENVIRONMENT VARIABLES
FIREBASE_PROJECT_ID = keane-camera
FIREBASE_AUTH_DOMAIN = keane-camera.firebaseapp.com
FIREBASE_APP_ID = 1:347988510953:web:a396411007a90d7e300878
FIREBASE_DATABASE_URL = https://keane-camera-default-rtdb.asia-southeast1.firebasedatabase.app/
FIREBASE_API_KEY = your Firebase Web App apiKey
FIREBASE_CLIENT_EMAIL = service account email
FIREBASE_PRIVATE_KEY = service account private key (keep secret)
CAMERA_ACCESS_PASSWORD = a strong password you choose (keep secret)

FIREBASE
1. Start Firebase Authentication in the Firebase console. The app signs in with a Firebase custom token.
2. In Realtime Database > Rules, publish the contents of database.rules.json.
3. The service account used by Netlify must be allowed to sign custom tokens (Service Account Token Creator / iam.serviceAccounts.signBlob permission may be required).

IMPORTANT LIMITATIONS
This is a prototype, not a professionally monitored security system. Test thoroughly before relying on it. PeerJS public signalling may not connect on every network; a TURN service may be needed. iOS may suspend camera capture and alarms when Safari is backgrounded or the phone is locked. The web alarm requires the page to remain active and audio to have been enabled by a user gesture. There is no recording or OS-level push notification in this package. The shared password endpoint has no built-in rate limiting; do not expose it as a high-assurance security product.
