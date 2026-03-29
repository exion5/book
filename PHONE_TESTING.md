# Test on Your Phone - WSL Setup

Since you're using WSL2, the standard network setup doesn't work. Here are 3 solutions:

## Option 1: Port Forwarding (Recommended)

Open **PowerShell as Administrator** on Windows and run:

```powershell
netsh interface portproxy add v4tov4 listenport=5173 listenaddress=0.0.0.0 connectport=5173 connectaddress=172.25.198.13
```

Then find your Windows PC's IP:
```powershell
ipconfig
```

Look for "IPv4 Address" under your WiFi adapter (usually starts with 192.168.x.x)

**Access on phone:** `http://YOUR_WINDOWS_IP:5173`

### To remove the port forward later:
```powershell
netsh interface portproxy delete v4tov4 listenport=5173 listenaddress=0.0.0.0
```

---

## Option 2: Windows Firewall Rule

If Option 1 doesn't work, also add a firewall rule:

**PowerShell as Administrator:**
```powershell
New-NetFirewallRule -DisplayName "Vite Dev Server" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 5173
```

---

## Option 3: Use ngrok (Easiest, No Admin Required)

1. Download ngrok: https://ngrok.com/download
2. Run in WSL:
   ```bash
   ngrok http 5173
   ```
3. Use the public URL on your phone (works from anywhere!)

---

## Option 4: Test in Browser DevTools

If networking is too complex, use Chrome DevTools:
1. Press F12 in Chrome
2. Click "Toggle device toolbar" (phone icon)
3. Select "iPhone 12 Pro" or similar
4. Test at http://localhost:5173

---

## Troubleshooting

**Check Windows IP:**
```powershell
ipconfig | findstr IPv4
```

**Make sure phone and PC are on same WiFi!**
