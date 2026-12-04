#!/bin/bash

set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Create shared Docker network if it doesn't exist
create_network() {
    if ! docker network inspect shared-network >/dev/null 2>&1; then
        echo "Creating shared Docker network..."
        docker network create shared-network
    else
        echo "Shared Docker network already exists."
    fi
}

create_env() {
    for project in django laravel; do
        if [ ! -f "$ROOT_DIR/$project/.env" ]; then
            echo "Creating $project/.env..."
            cp "$ROOT_DIR/$project/.env.example" "$ROOT_DIR/$project/.env"
        fi
    done
}

# Start all projects
start() {
    create_network
    create_env

    echo "Starting Django..."
    docker compose -p django \
        -f "$ROOT_DIR/django/docker-compose.yml" \
        up -d --build

    echo "Starting Laravel..."
    docker compose -p laravel \
        -f "$ROOT_DIR/laravel/docker-compose.yml" \
        up -d --build

    echo "Starting React..."
    docker compose -p reactjs \
        -f "$ROOT_DIR/reactjs/docker-compose.yml" \
        up -d --build
        
    echo "Starting Go Health Service..."
    docker compose -p health-service \
    	-f "$ROOT_DIR/health-service/docker-compose.yml" \
   	 up -d --build    

    echo "All projects started!"
    echo "Click here: http://localhost:5173"
}

# Stop all projects
stop() {
    echo "Stopping Django..."
    docker compose -p django \
        -f "$ROOT_DIR/django/docker-compose.yml" down

    echo "Stopping Laravel..."
    docker compose -p laravel \
        -f "$ROOT_DIR/laravel/docker-compose.yml" down

    echo "Stopping React..."
    docker compose -p reactjs \
        -f "$ROOT_DIR/reactjs/docker-compose.yml" down
        
   echo "Stopping Go Health Service..."
   docker compose -p health-service \
   	-f "$ROOT_DIR/health-service/docker-compose.yml" down     

    echo "All projects stopped!"
}

# Show containers status
status() {
    docker compose -p django \
        -f "$ROOT_DIR/django/docker-compose.yml" ps

    docker compose -p laravel \
        -f "$ROOT_DIR/laravel/docker-compose.yml" ps

    docker compose -p reactjs \
        -f "$ROOT_DIR/reactjs/docker-compose.yml" ps
        
   docker compose -p health-service \
    -f "$ROOT_DIR/health-service/docker-compose.yml" ps     
}

case "${1:-start}" in
    start)
        start
        ;;
    stop)
        stop
        ;;
    restart)
        stop
        start
        ;;
    status)
        status
        ;;
    *)
        echo "Usage: $0 {start|stop|restart|status}"
        exit 1
        ;;
esac
