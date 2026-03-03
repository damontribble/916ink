#!/bin/bash

# Push to GitHub and deploy to Vercel
# Usage: ./scripts/deploy.sh "commit message"

set -e

if [ -z "$1" ]; then
  echo "Usage: ./scripts/deploy.sh \"commit message\""
  exit 1
fi

git add -A
git commit -m "$1"
git push

echo ""
echo "Deploying to Vercel..."
vercel --prod --yes 2>&1
echo "Deploy complete!"
