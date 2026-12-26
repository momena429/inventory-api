pipeline {
    agent any

    environment {
        IMAGE_NAME     = "inventory-api"
        CONTAINER_NAME = "inventory-api"
        APP_PORT       = "3000"
    }

    stages {
        stage("Install Dependencies") {
            steps {
                sh "npm ci"
            }
        }

        stage("Test") {
            steps {
                sh "npm test"
            }
        }

        stage("Build Docker Image") {
            steps {
                sh "docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest ."
            }
        }

        stage("Deploy") {
            steps {
                sh "docker rm -f ${CONTAINER_NAME} || true"
                sh "docker run -d --name ${CONTAINER_NAME} -p ${APP_PORT}:3000 --restart unless-stopped ${IMAGE_NAME}:latest"
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded - application deployed on port ${APP_PORT}"
        }
        failure {
            echo "Pipeline failed - deployment was skipped"
        }
    }
}
