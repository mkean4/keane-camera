import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { createHash, timingSafeEqual } from "node:crypto";

function getAdminApp() {
  if (getApps().length) return getApps()[0];
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !clientEmail || !privateKey) throw new Error("Firebase server credentials are missing.");
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }), projectId });
}

function safeCompare(a, b) {
  const first = Buffer.from(a);
  const second = Buffer.from(b);
  return first.length === second.length && timingSafeEqual(first, second);
}

export default async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  try {
    const { room, password } = await request.json();
    if (typeof room !== "string" || typeof password !== "string" || room.length < 3 || room.length > 40 || password.length < 10 || password.length > 200 || !/^[a-zA-Z0-9_-]+$/.test(room)) {
      return Response.json({ error: "Please check your room name and password." }, { status: 400 });
    }
    const expected = process.env.CAMERA_ACCESS_PASSWORD;
    if (!expected || !safeCompare(password, expected)) return Response.json({ error: "Incorrect camera password." }, { status: 401 });
    const roomKey = createHash("sha256").update(room.toLowerCase()).digest("hex");
    const token = await getAuth(getAdminApp()).createCustomToken(`camera-${roomKey}`, { room: roomKey });
    return Response.json({ token, roomKey }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Session error:", error.message);
    return Response.json({ error: "Unable to create a secure session." }, { status: 500 });
  }
};
