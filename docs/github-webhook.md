# GitHub Webhook - Jenkins CI/CD

## Objectif
Déclencher automatiquement le pipeline Jenkins après chaque push
sur la branche main du dépôt GitHub.

## Architecture
GitHub -> ngrok -> Jenkins -> AppGestion-Projets-CI

## Configuration
- Événement GitHub : push
- Branche : main
- Endpoint Jenkins : /github-webhook/
- Déclencheur Jenkins : GitHub hook trigger for GITScm polling

## Vérification
Le webhook a été testé avec succès avec une réponse HTTP 200.
