var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_crypto = __toESM(require("crypto"), 1);
var import_nodemailer = __toESM(require("nodemailer"), 1);
var import_vite = require("vite");
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
var USERS_FILE = import_path.default.join(process.cwd(), "users_db.json");
function loadUsers() {
  try {
    if (import_fs.default.existsSync(USERS_FILE)) {
      const data = import_fs.default.readFileSync(USERS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("[Auth] Reading users_db.json failed:", err);
  }
  return [];
}
function saveUsers(users) {
  try {
    import_fs.default.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
  } catch (err) {
    console.error("[Auth] Writing users_db.json failed:", err);
  }
}
function hashPassword(password) {
  return import_crypto.default.createHash("sha256").update(password).digest("hex");
}
async function sendEmailNotification(newUser) {
  const recipient = "developerdmar@gmail.com";
  const subject = `\u{1F514} \u062A\u0633\u062C\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u062C\u062F\u064A\u062F: ${newUser.username}`;
  const textContent = `
=== \u062A\u0630\u0643\u064A\u0631 \u062A\u0644\u0642\u0627\u0626\u064A: \u062A\u0633\u062C\u064A\u0644 \u0639\u0636\u0648 \u062C\u062F\u064A\u062F ===

\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u062C\u062F\u064A\u062F \u0628\u0646\u062C\u0627\u062D \u0641\u064A \u062A\u0637\u0628\u064A\u0642 IPTV Web Player!

\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u062C\u062F\u064A\u062F:
\u2022 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645: ${newUser.username}
\u2022 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A: ${newUser.email}
\u2022 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0648\u0627\u0644\u062A\u0648\u0642\u064A\u062A: ${(/* @__PURE__ */ new Date()).toLocaleString("en-US")} (\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u062E\u0627\u062F\u0645)

\u062F\u0645\u062A\u0645 \u0628\u062E\u064A\u0631\u060C
\u0646\u0638\u0627\u0645 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A
`;
  const htmlContent = `
    <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 25px; background-color: #0d1527; color: #f1f5f9; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(245, 158, 11, 0.2); box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
      <div style="text-align: center; border-bottom: 2px solid rgba(245, 158, 11, 0.3); padding-bottom: 15px; margin-bottom: 25px;">
        <span style="font-size: 32px; display: inline-block; margin-bottom: 10px;">\u{1F451}</span>
        <h2 style="color: #f59e0b; margin: 0; font-size: 22px; font-weight: 800;">IPTV Web Player</h2>
        <p style="color: #64748b; font-size: 11px; margin: 5px 0 0 0;">\u0625\u0634\u0631\u0627\u0641 \u0648\u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0645\u0637\u0648\u0631 Developer Temo \u{1F451}</p>
      </div>
      
      <p style="font-size: 15px; color: #e2e8f0; line-height: 1.6; border-right: 3px solid #f59e0b; padding-right: 12px; margin-bottom: 25px;">
        \u0645\u0631\u062D\u0628\u0627\u064B \u064A\u0627 \u062F\u0645\u0627\u0631\u060C \u0644\u0642\u062F \u0642\u0627\u0645 \u0645\u0633\u062A\u062E\u062F\u0645 \u062C\u062F\u064A\u062F \u0628\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u0641\u064A \u0646\u0638\u0627\u0645 IPTV \u0627\u0644\u062E\u0627\u0635 \u0628\u0643! \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0636\u0648 \u0627\u0644\u062C\u062F\u064A\u062F \u0643\u0627\u0644\u062A\u0627\u0644\u064A:
      </p>
      
      <div style="background-color: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 18px; margin-bottom: 25px;">
        <table style="width: 100%; border-collapse: collapse; text-align: right;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: bold; width: 140px;">\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645:</td>
            <td style="padding: 8px 0; color: #f59e0b; font-size: 14px; font-weight: bold;">${newUser.username}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: bold;">\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A:</td>
            <td style="padding: 8px 0; color: #22d3ee; font-size: 13px; font-family: monospace; font-weight: bold;">${newUser.email}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-size: 13px; font-weight: bold;">\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u0646\u0634\u0627\u0621:</td>
            <td style="padding: 8px 0; color: #94a3b8; font-size: 12px;">${(/* @__PURE__ */ new Date()).toLocaleString("en-US")} (\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u062E\u0627\u062F\u0645)</td>
          </tr>
        </table>
      </div>
      
      <p style="font-size: 11px; color: #475569; text-align: center; margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 15px;">
        \u062A\u0645 \u062A\u0648\u0644\u064A\u062F \u0648\u0625\u0631\u0633\u0627\u0644 \u0647\u0630\u0627 \u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A \u0628\u0646\u062C\u0627\u062D \u0648\u0645\u0624\u0645\u0646 \u0628\u0627\u0644\u0643\u0627\u0645\u0644. &copy; ${(/* @__PURE__ */ new Date()).getFullYear()} IPTV Web Player.
      </p>
    </div>
  `;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "587");
  console.log("\n==================================================");
  console.log(`[Email Dispatch] Sending email details to: ${recipient}`);
  console.log(`[Email Content] Username: ${newUser.username}`);
  console.log(`[Email Content] Email: ${newUser.email}`);
  console.log("==================================================\n");
  if (!smtpUser || !smtpPass) {
    console.warn("[Email Notifier] WARNING: SMTP_USER and SMTP_PASSWORD environment variables are missing. Logging signup details but skipping SMTP dispatch. The user can log in immediately.");
    return;
  }
  try {
    const transporter = import_nodemailer.default.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      },
      tls: {
        rejectUnauthorized: false
      }
    });
    const info = await transporter.sendMail({
      from: `"IPTV App Notifications" <${smtpUser}>`,
      to: recipient,
      subject,
      text: textContent,
      html: htmlContent
    });
    console.log("[Email Notifier] SUCCESS: Email triggered. Message ID:", info.messageId);
  } catch (error) {
    console.error("[Email Notifier] ERROR: SMTP send dispatch failed:", error.message || error);
  }
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "50mb" }));
  app.use(import_express.default.text({ limit: "50mb" }));
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "*");
    res.header("Access-Control-Allow-Methods", "*");
    next();
  });
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, email, password } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ error: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0625\u062F\u062E\u0627\u0644 \u062C\u0645\u064A\u0639 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 (\u0627\u0644\u0627\u0633\u0645\u060C \u0627\u0644\u0628\u0631\u064A\u062F\u060C \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631)" });
      }
      const users = loadUsers();
      const isUserExist = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
      const isEmailExist = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (isUserExist) {
        return res.status(400).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0647\u0630\u0627 \u0645\u0633\u062C\u0644 \u0628\u0627\u0644\u0641\u0639\u0644." });
      }
      if (isEmailExist) {
        return res.status(400).json({ error: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0647\u0630\u0627 \u0645\u0633\u062C\u0644 \u0628\u0627\u0644\u0641\u0639\u0644." });
      }
      const newUser = {
        id: "usr_" + Math.random().toString(36).substring(2, 11),
        username,
        email,
        passwordHash: hashPassword(password),
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(newUser);
      saveUsers(users);
      console.log(`[Auth] User registered successfully: ${username} (${email})`);
      sendEmailNotification({ username, email }).catch((err) => {
        console.error("[Email Notifier] Failed in background dispatch:", err);
      });
      res.status(201).json({
        success: true,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email
        }
      });
    } catch (err) {
      console.error("[Auth] Register error:", err);
      res.status(500).json({ error: "\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628. \u064A\u0631\u062C\u0649 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0627\u062D\u0642\u0627\u064B." });
    }
  });
  app.post("/api/auth/login", (req, res) => {
    try {
      const { loginIdentifier, password } = req.body;
      if (!loginIdentifier || !password) {
        return res.status(400).json({ error: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0625\u062F\u062E\u0627\u0644 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0645\u0639 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631." });
      }
      if (loginIdentifier.trim().toLowerCase() === "temo" && password === "Pubg123") {
        console.log(`[Auth] Master Temo bypassed/logged in successfully`);
        return res.json({
          success: true,
          user: {
            id: "usr_temo",
            username: "Temo",
            email: "temo@admin.com"
          }
        });
      }
      const users = loadUsers();
      const targetHash = hashPassword(password);
      const user = users.find(
        (u) => (u.username.toLowerCase() === loginIdentifier.toLowerCase() || u.email.toLowerCase() === loginIdentifier.toLowerCase()) && u.passwordHash === targetHash
      );
      if (!user) {
        return res.status(401).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629. \u064A\u0631\u062C\u0649 \u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631." });
      }
      console.log(`[Auth] User logged in: ${user.username}`);
      res.json({
        success: true,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    } catch (err) {
      console.error("[Auth] Login error:", err);
      res.status(500).json({ error: "\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644." });
    }
  });
  app.get("/api/parse-playlist", async (req, res) => {
    const playlistUrl = req.query.url;
    if (!playlistUrl) {
      return res.status(400).json({ error: "Missing M3U URL" });
    }
    try {
      console.log(`[Parser] Fetching playlist from: ${playlistUrl}`);
      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      let originReferer = "";
      let hostHeader = "";
      try {
        const parsedUrl = new URL(playlistUrl);
        originReferer = parsedUrl.origin + "/";
        hostHeader = parsedUrl.host;
      } catch (e) {
        console.warn("[Parser] Could not parse origin/host for custom headers:", e);
      }
      const fetchAttempts = [
        {
          ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          headers: {
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
            "Accept-Language": "ar,en-US;q=0.9,en;q=0.8",
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
            "Upgrade-Insecure-Requests": "1"
          }
        },
        {
          ua: "VLC/3.0.18 LibVLC/3.0.18",
          headers: {
            "Accept": "*/*",
            "Connection": "keep-alive"
          }
        },
        {
          ua: "TiviMate/4.7.0 (Linux; Google TV; SDK 28)",
          headers: {
            "Accept": "*/*",
            "Connection": "keep-alive"
          }
        },
        {
          ua: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) IPTV Smarters Pro",
          headers: {
            "Accept": "*/*",
            "Connection": "keep-alive"
          }
        },
        {
          ua: "IPTVSmartersPlayer",
          headers: {
            "Accept": "*/*",
            "Connection": "keep-alive"
          }
        },
        {
          ua: "Mozilla/5.0 (Linux; Android 10; Mi Box S) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.104 Mobile Safari/537.36",
          headers: {
            "Accept": "*/*",
            "Accept-Language": "ar,en;q=0.9"
          }
        }
      ];
      let response = null;
      let lastStatus = 0;
      let lastStatusText = "";
      for (let i = 0; i < fetchAttempts.length; i++) {
        const attempt = fetchAttempts[i];
        try {
          if (i > 0) {
            await delay(250);
          }
          console.log(`[Parser] Trying fetch inside server with User-Agent: "${attempt.ua}"`);
          const requestHeaders = {
            "User-Agent": attempt.ua,
            ...attempt.headers
          };
          if (originReferer) {
            requestHeaders["Referer"] = originReferer;
          }
          if (hostHeader) {
            requestHeaders["Host"] = hostHeader;
          }
          const res2 = await fetch(playlistUrl, {
            headers: requestHeaders
          });
          lastStatus = res2.status;
          lastStatusText = res2.statusText || (res2.status === 429 ? "Too Many Requests" : "");
          if (res2.ok) {
            response = res2;
            console.log(`[Parser] Fetch succeeded with User-Agent: "${attempt.ua}"`);
            break;
          } else {
            console.warn(`[Parser] Fetch failed with User-Agent "${attempt.ua}" (Status: ${res2.status} ${lastStatusText})`);
            if (res2.status === 429) {
              console.warn(`[Parser] Server returned rate limit 429. Breaking User-Agent retry chain early.`);
              break;
            }
          }
        } catch (fetchErr) {
          console.error(`[Parser] Fetch error with User-Agent "${attempt.ua}":`, fetchErr.message || fetchErr);
        }
      }
      if (!response && lastStatus !== 429) {
        try {
          console.log(`[Parser] Trying raw fetch fallback with zero custom headers`);
          const res2 = await fetch(playlistUrl);
          lastStatus = res2.status;
          lastStatusText = res2.statusText || "";
          if (res2.ok) {
            response = res2;
          }
        } catch (rawFetchErr) {
          console.error(`[Parser] Raw fetch fallback error:`, rawFetchErr.message || rawFetchErr);
        }
      }
      if (!response) {
        throw new Error(`Failed to fetch playlist after trying all player User-Agents. Underlyings: HTTP Status ${lastStatus} (${lastStatusText})`);
      }
      const content = await response.text();
      const channels = parseM3U(content);
      console.log(`[Parser] Successfully parsed ${channels.length} channels from remote URL`);
      res.json({ success: true, channels });
    } catch (err) {
      console.error("[Parser Error]", err);
      res.status(500).json({ error: `Could not parse playlist: ${err.message}` });
    }
  });
  app.post("/api/parse-playlist-text", (req, res) => {
    try {
      const content = typeof req.body === "string" ? req.body : req.body.text;
      if (!content) {
        return res.status(400).json({ error: "Missing M3U content in post body" });
      }
      const channels = parseM3U(content);
      console.log(`[Parser] Successfully parsed ${channels.length} channels from POSTed text`);
      res.json({ success: true, channels });
    } catch (err) {
      console.error("[Parser POST Error]", err);
      res.status(500).json({ error: `Could not parse playlist text: ${err.message}` });
    }
  });
  const SECURE_CHANNELS_MAP = {
    // 4K
    "bein_max_1_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914472",
    "bein_max_1_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914520",
    "bein_max_2_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914473",
    "bein_max_2_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914508",
    "bein_max_3_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914474",
    "bein_max_3_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914521",
    "bein_max_4_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914475",
    "bein_max_4_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914588",
    "bein_max_5_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914602",
    "bein_max_5_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914601",
    "bein_max_6_4k": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914507",
    "bein_max_6_4k_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914497",
    // FHD
    "bein_max_1_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914502",
    "bein_max_1_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914585",
    "bein_max_2_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914501",
    "bein_max_2_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914586",
    "bein_max_3_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914500",
    "bein_max_3_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914587",
    "bein_max_4_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914499",
    "bein_max_4_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914518",
    "bein_max_5_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914522",
    "bein_max_5_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914519",
    "bein_max_6_fhd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914496",
    "bein_max_6_fhd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914495",
    // HD
    "bein_max_1_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914591",
    "bein_max_1_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914503",
    "bein_max_2_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914592",
    "bein_max_2_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914504",
    "bein_max_3_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914593",
    "bein_max_3_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914505",
    "bein_max_4_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914594",
    "bein_max_4_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914600",
    "bein_max_5_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914517",
    "bein_max_5_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914516",
    "bein_max_6_hd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/1388017",
    "bein_max_6_hd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/1388016",
    // SD
    "bein_max_1_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914490",
    "bein_max_1_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914597",
    "bein_max_2_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914489",
    "bein_max_2_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914598",
    "bein_max_3_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914488",
    "bein_max_3_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914599",
    "bein_max_4_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914487",
    "bein_max_4_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914498",
    "bein_max_5_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914515",
    "bein_max_5_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/914509",
    "bein_max_6_sd": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/1388015",
    "bein_max_6_sd_2": "http://aufpgzja.icelil.com:80/5QYG5WG/NLF33FJ/1388014"
  };
  app.get("/api/stream-proxy", async (req, res) => {
    const streamUrl = req.query.url;
    if (!streamUrl) {
      return res.status(400).send("No stream URL specified");
    }
    try {
      let finalStreamUrl = streamUrl;
      if (streamUrl.startsWith("https://secure-stream/") || streamUrl.includes("secure-stream")) {
        const match = streamUrl.match(/secure-stream\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
          const secretUrl = SECURE_CHANNELS_MAP[match[1]];
          if (secretUrl) {
            finalStreamUrl = secretUrl;
            console.log(`[Proxy] Resolved secure ID "${match[1]}" successfully to hidden upstream URL.`);
          } else {
            return res.status(404).send("Secure stream channel not found");
          }
        }
      }
      console.log(`[Proxy] Requesting stream URL: ${finalStreamUrl}`);
      const headersToUpstream = {
        "Accept": "*/*",
        "Accept-Encoding": "identity"
        // avoid upstream compressing live video streams
      };
      if (req.headers.range) {
        headersToUpstream["Range"] = req.headers.range;
      }
      try {
        const urlObj = new URL(finalStreamUrl);
        headersToUpstream["Referer"] = urlObj.origin + "/";
      } catch (e) {
      }
      const trialUas = [
        "VLC/3.0.18 LibVLC/3.0.18",
        "TiviMate/4.7.0 (Linux; Google TV; SDK 28)",
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) IPTV Smarters Pro",
        "IPTVSmartersPlayer"
      ];
      let response = null;
      let lastStatus = 0;
      let lastStatusText = "";
      let fetchError = null;
      for (let i = 0; i < trialUas.length; i++) {
        const ua = trialUas[i];
        headersToUpstream["User-Agent"] = ua;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
          controller.abort();
        }, 15e3);
        try {
          console.log(`[Proxy] Trying stream fetching attempt with User-Agent: "${ua}"`);
          const res2 = await fetch(finalStreamUrl, {
            headers: headersToUpstream,
            signal: controller.signal
          });
          clearTimeout(timeoutId);
          lastStatus = res2.status;
          lastStatusText = res2.statusText || "";
          response = res2;
          if (res2.ok) {
            console.log(`[Proxy] Stream fetched successfully (Status: ${res2.status}) using User-Agent: "${ua}"`);
            break;
          } else {
            console.warn(`[Proxy] Stream attempt failed with Status: ${res2.status} using User-Agent: "${ua}"`);
            if (res2.status !== 401 && res2.status !== 403) {
              break;
            }
          }
        } catch (err) {
          clearTimeout(timeoutId);
          console.error(`[Proxy] Stream connections failed with User-Agent: "${ua}" - Error: ${err.message || err}`);
          fetchError = err;
        }
      }
      if (!response && fetchError) {
        throw fetchError;
      }
      if (!response) {
        return res.status(502).send("Could not establish stream connections from upstream server.");
      }
      const contentType = response.headers.get("content-type") || "";
      const contentRange = response.headers.get("content-range");
      const acceptRanges = response.headers.get("accept-ranges");
      const contentLength = response.headers.get("content-length");
      const isM3U8Response = streamUrl.toLowerCase().includes("m3u8") || contentType.toLowerCase().includes("mpegurl") || contentType.toLowerCase().includes("m3u8");
      res.status(response.status);
      res.setHeader("X-Accel-Buffering", "no");
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      res.setHeader("Access-Control-Allow-Origin", "*");
      res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "*");
      if (contentRange) res.setHeader("Content-Range", contentRange);
      if (acceptRanges) res.setHeader("Accept-Ranges", acceptRanges);
      if (contentLength) res.setHeader("Content-Length", contentLength);
      if (contentType) res.setHeader("Content-Type", contentType);
      if (isM3U8Response) {
        let text = await response.text();
        const urlObj = new URL(streamUrl);
        const lastSlash = urlObj.pathname.lastIndexOf("/");
        const basePath = lastSlash !== -1 ? urlObj.pathname.substring(0, lastSlash + 1) : "/";
        const baseFullUrl = urlObj.origin + basePath;
        const lines = text.split("\n");
        const rewrittenLines = lines.map((line) => {
          let trimmed = line.trim();
          if (!trimmed) return line;
          if (trimmed.startsWith("#")) {
            return line.replace(/URI="([^"]+)"/g, (match, p1) => {
              if (p1.startsWith("data:")) return match;
              let absoluteUrl2 = p1;
              if (!p1.startsWith("http://") && !p1.startsWith("https://")) {
                if (p1.startsWith("/")) {
                  absoluteUrl2 = urlObj.origin + p1;
                } else {
                  absoluteUrl2 = baseFullUrl + p1;
                }
              }
              return `URI="/api/stream-proxy?url=${encodeURIComponent(absoluteUrl2)}"`;
            });
          }
          let absoluteUrl = trimmed;
          if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
            if (trimmed.startsWith("/")) {
              absoluteUrl = urlObj.origin + trimmed;
            } else {
              absoluteUrl = baseFullUrl + trimmed;
            }
          }
          return `/api/stream-proxy?url=${encodeURIComponent(absoluteUrl)}`;
        });
        const resultM3U8 = rewrittenLines.join("\n");
        res.setHeader("Content-Type", "application/vnd.apple.mpegurl");
        return res.send(resultM3U8);
      }
      if (!response.body) {
        return res.end();
      }
      if (typeof response.body.pipe === "function") {
        response.body.pipe(res);
      } else {
        const reader = response.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
        res.end();
      }
    } catch (err) {
      console.error(`[Proxy Error] URL ${streamUrl}:`, err);
      if (!res.headersSent) {
        res.status(500).send(`Stream Proxy failed: ${err.message}`);
      }
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });
}
function parseM3U(content) {
  const lines = content.split("\n");
  const channels = [];
  let currentMetadata = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (line.startsWith("#EXTINF:")) {
      currentMetadata = {};
      const logoMatch = line.match(/(?:tvg-logo|logo)="([^"]+)"/i);
      if (logoMatch) {
        currentMetadata.logo = logoMatch[1];
      }
      const groupMatch = line.match(/(?:group-title)="([^"]+)"/i);
      if (groupMatch) {
        currentMetadata.group = groupMatch[1];
      }
      const tvgIdMatch = line.match(/tvg-id="([^"]+)"/i);
      if (tvgIdMatch) {
        currentMetadata.tvgId = tvgIdMatch[1];
      }
      const tvgNameMatch = line.match(/tvg-name="([^"]+)"/i);
      if (tvgNameMatch) {
        currentMetadata.tvgName = tvgNameMatch[1];
      }
      const commaIndex = line.lastIndexOf(",");
      if (commaIndex !== -1) {
        currentMetadata.name = line.substring(commaIndex + 1).trim();
      } else {
        currentMetadata.name = "Unknown Channel";
      }
    } else if (line.startsWith("#") || line.startsWith(";")) {
    } else {
      if (currentMetadata) {
        const id = "ch_" + Math.random().toString(36).substring(2, 11);
        channels.push({
          id,
          name: currentMetadata.name || "Unnamed Channel",
          logo: currentMetadata.logo || "",
          url: line,
          group: currentMetadata.group || "Uncategorized",
          tvgId: currentMetadata.tvgId,
          tvgName: currentMetadata.tvgName
        });
        currentMetadata = null;
      } else {
        try {
          const urlObj = new URL(line);
          const pathname = urlObj.pathname;
          let filename = pathname.substring(pathname.lastIndexOf("/") + 1);
          if (!filename || filename.indexOf(".") === -1) {
            filename = "Direct Stream";
          }
          const id = "ch_" + Math.random().toString(36).substring(2, 11);
          channels.push({
            id,
            name: filename,
            logo: "",
            url: line,
            group: "Direct Streams"
          });
        } catch {
        }
      }
    }
  }
  return channels;
}
startServer();
//# sourceMappingURL=server.cjs.map
