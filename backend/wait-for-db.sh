#!/bin/sh

echo "Waiting for MySQL..."

while ! nc -z db 3306; do
  sleep 2
done

echo "MySQL started"

exec java -jar app.jar
