import express from "express";
import bodyParser from "body-parser";
import cors from 'cors'
import speakeasy from "speakeasy";
import qrcode from "qrcode";

const app = express();
app.use(bodyParser.json());
app.use(cors())
// In real apps, save user secret in DB
let userSecret = null;

app.get('/', (req, res) => {
    res.json({ status: true, msg: "server up" })
});

// Step 1: Generate secret and QR code
app.get("/generate-2fa", async (req, res) => {
  const secret = speakeasy.generateSecret({
    name: "MyApp (YourName)", // shows in Google Authenticator
    length: 20,
  });

  userSecret = secret.base32; // Save in DB per user

  const qrImageUrl = await qrcode.toDataURL(secret.otpauth_url || "");
  res.json({
    secret: secret.base32,
    qrImageUrl, // scan this with Google Authenticator
  });
});

// Step 2: Verify token from user
app.post("/verify-2fa", (req, res) => {
  const { token } = req.body;

  userSecret = 'N5GHCR3ZIRIW4N2DF5KCMYSSLBIDSILL'

  if (!userSecret) {
    return res.status(400).json({ success: false, message: "No secret set" });
  }

  const verified = speakeasy.totp.verify({
    secret: userSecret,
    encoding: "base32",
    token,
    window: 1, // allow +/- 30 sec window
  });

  if (verified) {
    return res.json({ success: true, message: "2FA verified successfully" });
  } else {
    return res.status(400).json({ success: false, message: "Invalid token" });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
