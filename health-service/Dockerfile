FROM golang:1.22-alpine AS build
WORKDIR /src
COPY go.mod ./
COPY . .
RUN CGO_ENABLED=0 go build -o /out/health-service ./cmd/health-service

FROM alpine:3.20
RUN adduser -D app
USER app
COPY --from=build /out/health-service /health-service
ENV PORT=8080
EXPOSE 8080
ENTRYPOINT ["/health-service"]
