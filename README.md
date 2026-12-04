# Multi-Project Docker Environment

This repository contains three independent projects running with Docker Compose:

- **Django** – Backend API with postgresql database
- **Laravel** – Backend application
- **React.js** – Frontend application consuming the Django API
- **health-service** – health-service Go API

Each project has its own Docker Compose configuration and runs independently. A shared Docker network allows containers from different projects to communicate.

## 1. Project Structure
```text
projects/
├── django/
│   ├── docker-compose.yml
|   ├── README.md
│   └── ...
├── laravel/
│   ├── docker-compose.yml
|   ├── README.md
│   └── ...
├── reactjs/
│   ├── docker-compose.yml
|   ├── README.md
│   └── ...
├── health-service/
│   ├── docker-compose.yml
│   └── ...
└── run-all.sh
```

## 2. Architecture

```text
                 Host Machine
                      |
       +--------------+--------------+--------------+
       |              |              |              |
   Django          Laravel         React.js         health-service
   :8000            :8001           :5173           :8003
       |              |              |              |    
       +--------------+--------------+--------------+
                      |
               shared-network
                      |
                postgres Database
                  :5432
```

All projects use separate Docker Compose projects but share the external Docker network.

## 3. Docker Network Setup

Create the shared network once:

```bash
docker network create shared-network
```

Verify:

```bash
docker network ls
```

Each Compose file must declare:

```yaml
networks:
  shared-network:
    external: true
```

Containers that need cross-project communication must join this network.

For example, Django postgres:

```yaml
services:
  db:
    image: postgres
    networks:
      - shared-network

networks:
  shared-network:
    external: true
```

Laravel application:

```yaml
services:
  app:
    networks:
      - shared-network

networks:
  shared-network:
    external: true
```

## 4. Running All Projects

Start all projects:

```bash
./run-all.sh start
```

Stop all projects:

```bash
./run-all.sh stop
```

Restart all projects:

```bash
./run-all.sh restart
```

Check container status:

```bash
./run-all.sh status
```

The script starts each project using its own Compose project name:

- `django`
- `laravel`
- `reactjs`
- `health-service`


## 5. Important Notes

- Each project has its own Docker Compose configuration.
- Each project can be started and stopped independently.
- The shared network must exist before starting the projects.
- Containers must join `shared-network` to communicate across projects.
- Use service names instead of container names for internal communication.
- postgresql must be configured to accept connections from the Laravel container.
- postgresql credentials must match the Django database configuration.
