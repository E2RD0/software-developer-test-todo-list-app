#!/bin/sh
set -e

host_port="$1"
shift

host=$(echo "$host_port" | cut -d: -f1)
port=$(echo "$host_port" | cut -d: -f2)

until nc -z "$host" "$port"; do
  echo "Esperando a $host:$port..."
  sleep 1
done

exec "$@"
