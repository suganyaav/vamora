
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out VAMORA source code'
                checkout scm
            }
        }

        stage('Frontend Build') {
            steps {
                echo 'Building VAMORA Angular frontend'

                dir('vamora-frontend') {
                    bat 'npm ci'
                    bat 'npm run build'
                }
            }
        }

        stage('Discovery Server Build') {
            steps {
                echo 'Building Eureka Discovery Server'

                dir('vamora-backend/discovery-server') {
                    bat 'mvnw.cmd clean package'
                }
            }
        }
    }

    post {
        success {
            echo 'VAMORA frontend and discovery server builds completed successfully!'
        }

        failure {
            echo 'VAMORA CI pipeline failed. Check the console output.'
        }
    }
}
