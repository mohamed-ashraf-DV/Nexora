# Nexora Labs LLC Website

Complete company website and lightweight support/contact app for Nexora Labs LLC.

## Run

```powershell
node server.js
```

Open `http://localhost:3000`.

## MySQL

1. Create a database, for example `nexora_labs`.
2. Run `database/schema.sql`.
3. Install dependencies on the deployment server with `npm install`.
4. Set `MYSQL_URL`, for example:

```text
MYSQL_URL=mysql://user:password@localhost:3306/nexora_labs
```

If `MYSQL_URL` is not configured, submissions are saved to `data/messages.json`, which keeps the local demo working even without MySQL or npm.

## Company Details

NEXORA LABS LLC  
3400 Cottage Way, Ste G2 #34672, Sacramento, California 95825 US  
Email: info@nxoralabs.com  
Website: nxoralabs.com
