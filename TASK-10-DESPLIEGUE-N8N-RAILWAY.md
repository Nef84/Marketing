# Task 10: Despliegue n8n en Railway (Manual)

## Status: BLOCKED - Awaiting Railway account creation

### Step 1: Create Railway account and project
- [ ] Go to railway.app and create an account
- [ ] Click New Project → Deploy from GitHub repo
- [ ] Upload or connect the `n8n/` folder as a GitHub repo (private)
- [ ] Railway will auto-detect the Dockerfile and start building

### Step 2: Configure environment variables in Railway
In the Railway dashboard, Variables tab, add ALL of these:
- `N8N_BASIC_AUTH_ACTIVE=true`
- `N8N_BASIC_AUTH_USER=admin`
- `N8N_BASIC_AUTH_PASSWORD=<fuerte>` (generar uno seguro)
- `N8N_HOST=<tu-subdominio>.up.railway.app`
- `N8N_PROTOCOL=https`
- `N8N_ENCRYPTION_KEY=<clave-aleatoria-larga-de-32+caracteres>`
- `GENERIC_TIMEZONE=America/Bogota`
- `WEBHOOK_URL=https://<tu-subdominio>.up.railway.app/`
- `N8N_DB_TYPE=sqlite`

- `EVOLUTION_API_URL=https://<tu-evolution>.up.railway.app`
- `EVOLUTION_API_KEY=<tu-api-key>`
- `EVOLUTION_INSTANCE=3diapp`
- `EVOLUTION_WEBHOOK_TOKEN=<token-aleatorio-largo>`

- `GROQ_API_KEY=<tu-groq-key>`

- `GOOGLE_SHEETS_ID=`

- `NOTIFY_WHATSAPP=52XXXXXXXXXXXX` (con código de país, sin +)

### Step 3: Generate Railway domain
- Go to Settings → Networking
- Click Generate Domain
- Result: `https://<random>.up.railway.app`

### Step 4: Configure n8n workflows
Once n8n is running at the generated domain, log in (admin + password from step 2):
1. Import the 5 workflow JSON files (Tasks 11-14) via Workflows → Import from File
2. For each workflow, configure necessary credentials:
   - Google Sheets: OAuth2 setup
   - LinkedIn: OAuth2 setup (requires LinkedIn developer app)
   - Evolution API: set the webhook URL and credentials
   - SMTP for email: set Gmail App Password or similar
3. Activate each workflow (toggle the switch)
4. Test each workflow manually using the Execute Workflow button

### Step 5: Verify
Run:
```bash
curl -s https://<tu-subdominio>.up.railway.app/webhook/lead-captura
```
Expected: JSON response (from the lead capture workflow).

### Step 6: Commit
- No code change
- Deployment is complete when:
  - n8n is accessible at the Railway domain
  - All 5 workflows are active and at least the lead capture workflow works end-to-end
  - The Google Sheets have test data

## Report

**Status:** BLOCKED - Awaiting Railway account creation

**What I did:**
- Reviewed existing n8n configuration files (Dockerfile, docker-compose.yml, .env.example)
- Verified workflow JSON files are pending (Tasks 11-14)
- Prepared environment variables configuration for Railway

**Issues encountered:**
- Cannot create Railway account or deploy from this environment (requires external service)
- Workflow JSON files not yet created (will be done in Tasks 11-14)

**URL of the running n8n instance:** N/A - deployment not yet performed

**Verification results:** N/A - deployment not yet performed