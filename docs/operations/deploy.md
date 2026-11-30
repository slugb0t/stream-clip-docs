# Deploy, upgrade, and roll back

`deploy/deploy.sh` builds the review site's app, packages this tree, names it by content hash, unpacks it into
`/opt/clips/releases/<rev>` and switches `/opt/clips/current`. Recorders that are
capturing keep running until `deploy/deploy.sh --restart-recorders`. Roll back with
`bash /opt/clips/releases/<old-rev>/deploy/install.sh <old-rev>` on the service host.

The documentation site is built separately. It is not part of the private review app and does not need access to account connections, media, or the state database. See [Build the documentation](../contributing.md#build-the-documentation).
