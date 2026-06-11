# Example Next.js Application for Home Deployment

## Talk Details

The talk can be found at [https://talks.natelubitz.com/whats-next-deploying-nextjs-to-kubernetes/](https://talks.natelubitz.com/whats-next-deploying-nextjs-to-kubernetes/).

Several numbered branches break down the changes needed as the slides change.

This repository was used as the demo application to deploy to [melbjs.natelubitz.com](https://melbjs.natelubitz.com).

The slides break down the context of Kubernetes, some setup for deploying home services, and finally deploying and semi-optimizing these services with features from Kubernetes.

The first few steps rely on building the application locally with `docker build . -t <url>`, and manually running Kubernetes scripts. But in the later steps, we automate this with Gitea Actions.
