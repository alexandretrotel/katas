FROM public.ecr.aws/docker/library/node:26.15.0-trixie-slim AS node

FROM public.ecr.aws/docker/library/rust:1.100.1-slim-trixie
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm && npm install -g pnpm@12.31.0

RUN apt-get update && apt-get install -y --no-install-recommends lld && rm -rf /var/lib/apt/lists/*
ENV CARGO_PROFILE_DEV_DEBUG=0 RUSTFLAGS="-Clink-arg=-fuse-ld=lld"

RUN rustup component add rust-analyzer rust-src rustfmt

WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json Cargo.toml Cargo.lock ./
COPY tsconfig ./tsconfig
COPY web/package.json ./web/
COPY runner/package.json ./runner/
COPY cli/package.json ./cli/
COPY katas ./katas
RUN pnpm install --frozen-lockfile --filter katas --filter cli --filter runner --filter "./katas/**"
RUN cargo test --workspace --no-run
COPY .oxfmtrc.json ./
COPY cli ./cli
COPY runner ./runner

ENV CARGO_NET_OFFLINE=true
EXPOSE 4010
CMD ["node", "runner/server.ts"]
