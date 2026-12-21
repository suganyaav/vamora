
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    options {
        disableConcurrentBuilds()
    }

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
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }

        stage('Discovery Server Build') {
            steps {
                echo 'Building Eureka Discovery Server'

                dir('vamora-backend/discovery-server') {
                    sh 'chmod +x mvnw'
                    sh './mvnw clean package'
                }
            }
        }

        stage('API Gateway Build') {
            steps {
                echo 'Building VAMORA API Gateway'

                dir('vamora-backend/api-gateway') {
                    sh 'chmod +x mvnw'
                    sh './mvnw clean package'
                }
            }
        }

        stage('Auth Service Build') {
            steps {
                echo 'Building VAMORA Auth Service'

                withCredentials([
                    string(
                        credentialsId: 'vamora-db-password',
                        variable: 'DB_PASSWORD'
                    ),
                    file(
                        credentialsId: 'vamora-jwt-private-key',
                        variable: 'JWT_PRIVATE_KEY_FILE'
                    )
                ]) {
                    dir('vamora-backend/auth-service') {
                        sh '''
                            chmod +x mvnw
                            export JWT_PRIVATE_KEY_PATH="$JWT_PRIVATE_KEY_FILE"
                            ./mvnw clean package
                        '''
                    }
                }
            }
        }

        stage('Product Service Build') {
            steps {
                echo 'Building VAMORA Product Service'

                withCredentials([
                    string(
                        credentialsId: 'vamora-db-password',
                        variable: 'DB_PASSWORD'
                    )
                ]) {
                    dir('vamora-backend/product-service') {
                        sh '''
                            chmod +x mvnw
                            ./mvnw clean package
                        '''
                    }
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                echo 'Running SonarQube analysis for VAMORA'

                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('VAMORA-SonarQube') {
                        sh "${scannerHome}/bin/sonar-scanner"
                    }
                }
            }
        }
    }

    post {
        success {
            echo 'VAMORA frontend, backend services and SonarQube analysis completed successfully!'
        }

        failure {
            echo 'VAMORA CI pipeline failed. Check the console output.'
        }
    }
}
