# Folder Structures & ERM

When running a 40-agent swarm, organization is critical. Here are recommended folder structures for OppenAgent workspaces.

## The Manhattan Monorepo

Assign one window (quadrant) to each primary domain:
- **Window 1 (Top Left):** Frontend UI/UX
- **Window 2 (Top Right):** Backend APIs & DB
- **Window 3 (Bottom Left):** DevOps & Infrastructure
- **Window 4 (Bottom Right):** Security Audit & Testing

```text
/workspace
├── /frontend  (Window 1 focus)
├── /backend   (Window 2 focus)
├── /infra     (Window 3 focus)
└── /tests     (Window 4 focus)
```

## Microservices Swarm

If working on multiple services, assign windows to specific services.

```text
/workspace
├── /auth-service    (Window 1)
├── /payment-service (Window 2)
├── /user-service    (Window 3)
└── /api-gateway     (Window 4)
```
