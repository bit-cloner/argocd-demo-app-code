# Argo CD GitOps Demo - Application Code Repository

This repository contains the application code for three Node.js microservices used in the Argo CD GitOps demonstration.

## Repository Structure

```
app-code-repo/
├── microservice-1/
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
├── microservice-2/
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
├── microservice-3/
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
└── .github/
    └── workflows/
        ├── build-microservice-1.yaml
        ├── build-microservice-2.yaml
        └── build-microservice-3.yaml
```

## Microservices

Each microservice is a simple Node.js Express application that:
- Returns service name and cluster color information
- Provides health check endpoints
- Displays detailed environment information

### Endpoints

- `GET /` - Returns service name and cluster color
- `GET /health` - Health check endpoint
- `GET /info` - Detailed environment and request information

## CI/CD Workflow

The repository uses GitHub Actions to:
1. Build Docker images for each microservice
2. Push images to AWS ECR
3. Update the GitOps repository with new image tags
4. Trigger Argo CD sync (automatic via GitOps)

### Workflow Triggers

Each microservice has its own workflow that triggers on:
- Push to `main` branch with changes to the service directory
- Manual workflow dispatch

## Setup

### Prerequisites

- AWS Account with ECR repositories created
- GitHub repository secrets configured:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `GH_PAT` (Personal Access Token for updating GitOps repo)

### ECR Repositories

- `009160053139.dkr.ecr.eu-west-1.amazonaws.com/argocd-demo/microservice-1`
- `009160053139.dkr.ecr.eu-west-1.amazonaws.com/argocd-demo/microservice-2`
- `009160053139.dkr.ecr.eu-west-1.amazonaws.com/argocd-demo/microservice-3`

## Local Development

To run a microservice locally:

```bash
cd microservice-1
npm install
npm start
```

The service will be available at `http://localhost:3000`

## Docker Build

To build a Docker image locally:

```bash
cd microservice-1
docker build -t microservice-1:local .
docker run -p 3000:3000 -e SERVICE_NAME=microservice-1 -e CLUSTER_COLOR=local microservice-1:local
```

## Deployment Flow

1. Developer pushes code changes to this repository
2. GitHub Actions workflow builds and pushes Docker image to ECR
3. GitHub Actions updates image tag in GitOps repository
4. Argo CD detects change in GitOps repository
5. Argo CD syncs the change to Kubernetes clusters (Blue and Green)

## Related Repositories

- [GitOps Manifests](https://github.com/argocd-demo/gitops-manifests) - Kubernetes manifests and Helm charts
