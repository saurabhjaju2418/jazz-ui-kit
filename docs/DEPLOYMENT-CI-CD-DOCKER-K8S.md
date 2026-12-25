# Jazz UI Kit — Deployment Guide (CI/CD + Docker + Kubernetes)

Plain-English, step-by-step guide. Read the honest summary first — it will
save you time and money.

## 1. Honest summary (what to actually use)

| Option | Use it for | Cost |
|---|---|---|
| **Cloudflare Pages (primary, live now)** | The real public website: https://jazz-ui-kit.pages.dev/ | Free (zero spend) |
| Docker (this repo) | Run the exact same site on your own computer, or any server you control | Free locally |
| Kubernetes `k8s/` (optional) | Learning, or self-hosting on a cluster you already have | Free locally with kind/minikube; a cloud cluster costs money |
| Render (alternative) | Backup static hosting if you ever leave Cloudflare | Free tier exists (limits apply) |

This is a **static site**: No build step. The demo is plain HTML/CSS/JS files, so Docker only copies the static files into nginx.
There is no database, no backend server and **no secret/API key needed**
anywhere in this guide. Kubernetes does **not** make a static site faster
for visitors than Cloudflare — it is included for learning/self-hosting,
not because the live site needs it.

## 2. Files added for this plan

- `Dockerfile` — builds an nginx (Alpine) image, runs as non-root user 101,
  serves on port 8080, has a `/healthz` healthcheck.
- `nginx.conf` — static file serving, gzip, security headers, `/healthz`.
- `docker-compose.yml` — one-command local run on http://localhost:8081
- `.dockerignore` — keeps `node_modules`, `.git`, `.env` etc. out of the image.
- `k8s/deployment.yaml`, `k8s/service.yaml`, `k8s/kustomization.yaml`
  (+ `k8s/ingress.yaml` example for a real domain) — optional Kubernetes.
- `docs/ci/ci.yml` — ready CI workflow (see step 6 for why it lives in docs).

## 3. Step-by-step: run locally with Docker

You need Docker Desktop (Windows/Mac) or Docker Engine (Linux) installed.

```bash
# 1. Get the code
git clone https://github.com/saurabhjaju2418/jazz-ui-kit.git
cd jazz-ui-kit

# 2. Build and start (easiest way — Compose)
docker compose up --build

# 3. Open in your browser:
#    http://localhost:8081/demo/

# 4. Check it is healthy (new terminal)
curl http://localhost:8081/healthz        # expect: ok
curl -I http://localhost:8081/demo/   # expect: HTTP/1.1 200

# 5. Stop it
docker compose down
```

Plain Docker without Compose:

```bash
docker build -t jazz-ui-kit:local .
docker run --rm -p 8081:8080 jazz-ui-kit:local
# open http://localhost:8081/demo/  (Ctrl+C stops it)
```

## 4. Step-by-step: run locally with Kubernetes (kind or minikube)

Pick ONE of kind or minikube. Both are free and run on your computer.
You also need `kubectl`.

### Option A — kind

```bash
# 1. Create a local cluster (one time)
kind create cluster --name jazz

# 2. Build the image and load it into kind (kind cannot see your
#    local Docker images until you load them)
docker build -t jazz-ui-kit:local .
kind load docker-image jazz-ui-kit:local --name jazz

# 3. Deploy
kubectl apply -k k8s/
kubectl rollout status deployment/jazz-ui-kit
kubectl get pods,svc

# 4. Open it (keep this terminal running)
kubectl port-forward svc/jazz-ui-kit 8081:80
# open http://localhost:8081/demo/
curl http://localhost:8081/healthz        # expect: ok

# 5. Clean up when done
kubectl delete -k k8s/
kind delete cluster --name jazz
```

### Option B — minikube

```bash
# 1. Start minikube (one time)
minikube start

# 2. Build and load the image
docker build -t jazz-ui-kit:local .
minikube image load jazz-ui-kit:local

# 3. Deploy and check
kubectl apply -k k8s/
kubectl rollout status deployment/jazz-ui-kit
kubectl get pods,svc

# 4. Open it
kubectl port-forward svc/jazz-ui-kit 8081:80
# open http://localhost:8081/demo/

# 5. Clean up
kubectl delete -k k8s/
minikube stop
```

Notes: 2 replicas, small CPU/memory requests, non-root, read-only
filesystem and `/healthz` readiness/liveness probes are already set in
`k8s/deployment.yaml`. `k8s/ingress.yaml` is an example for a real cluster
with your own domain — it is **not** applied by default and you do not
need it locally. For a real cloud cluster, push the image to a registry
you own (for example GHCR) and change `image:` in `k8s/deployment.yaml`
to that name with a version tag (not `latest`).

## 5. Step-by-step: live deploy (Cloudflare primary, Render alternative)

### Cloudflare Pages — primary, zero spend (already live)

Live URL: https://jazz-ui-kit.pages.dev/

If the Pages project is connected to this GitHub repo (the current setup),
deploying is simply: push to `main` → Cloudflare builds and deploys
automatically → verify with the checklist in step 8.

To connect it from scratch: Cloudflare dashboard → Workers & Pages →
Create → Pages → Connect to Git → select `saurabhjaju2418/jazz-ui-kit` → set:
Build command: (leave empty — no build)  •  Output directory: / (repository root)
→ Save and Deploy. No environment variables/secrets are needed.

### Render — alternative only

Render dashboard → New → Static Site → connect `saurabhjaju2418/jazz-ui-kit` → set:
Build command: (leave empty)  •  Publish directory: .
Free static sites are fine for this; do not pay for a web service just to
serve static files. (If you specifically want the Docker image on Render,
use New → Web Service → Docker — but that is not needed for a static site.)

## 6. Step-by-step: enable CI (GitHub Actions)

The ready workflow is at `docs/ci/ci.yml`. It is in `docs/` because the
Muse GitHub App **cannot push files under `.github/workflows/`** via the
API — so a human copies it once:

```bash
mkdir -p .github/workflows
cp docs/ci/ci.yml .github/workflows/ci.yml
git add .github/workflows/ci.yml
git commit -m "ci: enable build/test/docker workflow"
git push
```

After that, every push/PR to `main` runs: build/test checks + Docker image
build + a container smoke test (`/healthz` and the home page). CI does not
deploy anything and needs no secrets. Deployment (CD) stays: push to
`main` → Cloudflare Pages auto-deploys. That is the whole CD pipeline for
a static site — keep it that simple.

## 7. Rollback (undo a bad deploy)

- **Cloudflare (live site):** dashboard → Workers & Pages → this project →
  Deployments → pick the last good deployment → "Rollback to this
  deployment". Instant, no code change. Then fix the code in git.
- **Git:** `git revert <bad-commit>` and push — Cloudflare redeploys the
  reverted code automatically. (Prefer revert over force-push.)
- **Docker locally:** keep the previous image tag, e.g.
  `docker build -t jazz-ui-kit:v1 .` before changes, then
  `docker run --rm -p 8081:8080 jazz-ui-kit:v1`.
- **Kubernetes:** `kubectl rollout undo deployment/jazz-ui-kit` then
  `kubectl rollout status deployment/jazz-ui-kit`.

## 8. Verify checklist (after every deploy)

- [ ] `curl -I https://jazz-ui-kit.pages.dev/demo/` returns `200`
- [ ] Open https://jazz-ui-kit.pages.dev/ on phone and desktop — page loads, no blank screen
- [ ] Copy buttons on demo components (Copy HTML / React / CSS)
- [ ] Local Docker: `docker compose up --build`, open
      http://localhost:8081/demo/, `curl http://localhost:8081/healthz` → `ok`
- [ ] If using Kubernetes: `kubectl rollout status deployment/jazz-ui-kit` succeeds
      and the port-forwarded page loads
- [ ] CI (once enabled) is green on the latest commit
- [ ] No secrets committed: `git status` clean of `.env` files (none are needed)

## 9. Troubleshooting

- **Port already in use:** change the left number in `docker-compose.yml`
  (`"8081:8080"`), or stop the other app using that port.
- **kind pod shows ImagePullBackOff:** you skipped
  `kind load docker-image jazz-ui-kit:local --name jazz` — run it, then
  `kubectl rollout restart deployment/jazz-ui-kit`.
- **Old page after deploy:** hard-refresh (Ctrl+Shift+R). HTML is served
  with `Cache-Control: no-cache`, so this should be rare.
- **Cloudflare build failed:** check the build settings in step 5 match
  exactly, then read the build log in the dashboard.
