
# Stage 1: Build the application
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

RUN mvn -B clean package

# Stage 2: Production runtime
FROM eclipse-temurin:21-jre

WORKDIR /app

RUN groupadd --system spring \
    && useradd --system --gid spring spring

COPY --from=build --chown=spring:spring \
    /app/target/discovery-server-0.0.1-SNAPSHOT.jar app.jar

USER spring

EXPOSE 8761

ENTRYPOINT ["java", "-jar", "app.jar"]
