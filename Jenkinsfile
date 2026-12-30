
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
		stage('Prepare Image Tag') {
			steps {
				script {
					env.IMAGE_TAG = sh(
						script: 'git rev-parse --short HEAD',
						returnStdout: true
					).trim()

					echo "Docker Image Tag: ${env.IMAGE_TAG}"
				}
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
					string(
						credentialsId: 'vamora-db-url',
						variable: 'DB_URL'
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
					),
					string(
						credentialsId: 'vamora-product-db-url',
						variable: 'DB_URL'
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
    
		stage('Docker Build') {
			steps {
				script {
					def registry = '986036122555.dkr.ecr.ap-south-1.amazonaws.com'

					sh """
						docker build -t ${registry}/vamora-discovery-server:${env.IMAGE_TAG} vamora-backend/discovery-server
						docker build -t ${registry}/vamora-api-gateway:${env.IMAGE_TAG} vamora-backend/api-gateway
						docker build -t ${registry}/vamora-auth-service:${env.IMAGE_TAG} vamora-backend/auth-service
						docker build -t ${registry}/vamora-product-service:${env.IMAGE_TAG} vamora-backend/product-service
						docker build -t ${registry}/vamora-frontend:${env.IMAGE_TAG} vamora-frontend
					"""
				}
			}
		}
		stage('ECR Push') {
			steps {
				script {
					def registry = '986036122555.dkr.ecr.ap-south-1.amazonaws.com'

					sh """
						aws ecr get-login-password --region ap-south-1 |
						docker login --username AWS --password-stdin ${registry}

						docker push ${registry}/vamora-discovery-server:${env.IMAGE_TAG}
						docker push ${registry}/vamora-api-gateway:${env.IMAGE_TAG}
						docker push ${registry}/vamora-auth-service:${env.IMAGE_TAG}
						docker push ${registry}/vamora-product-service:${env.IMAGE_TAG}
						docker push ${registry}/vamora-frontend:${env.IMAGE_TAG}
					"""
				}
			}
		}
		stage('EKS Deploy') {
			steps {
				script {
					def registry = '986036122555.dkr.ecr.ap-south-1.amazonaws.com'

					sh """
						kubectl set image deployment/discovery-server discovery-server=${registry}/vamora-discovery-server:${env.IMAGE_TAG} -n vamora
						kubectl set image deployment/api-gateway api-gateway=${registry}/vamora-api-gateway:${env.IMAGE_TAG} -n vamora
						kubectl set image deployment/auth-service auth-service=${registry}/vamora-auth-service:${env.IMAGE_TAG} -n vamora
						kubectl set image deployment/product-service product-service=${registry}/vamora-product-service:${env.IMAGE_TAG} -n vamora
						kubectl set image deployment/frontend frontend=${registry}/vamora-frontend:${env.IMAGE_TAG} -n vamora
					"""
				}
			}
		}
		stage('Rollout Verification') {
			steps {
				sh '''
					kubectl rollout status deployment/discovery-server -n vamora --timeout=180s
					kubectl rollout status deployment/api-gateway -n vamora --timeout=180s
					kubectl rollout status deployment/auth-service -n vamora --timeout=180s
					kubectl rollout status deployment/product-service -n vamora --timeout=180s
					kubectl rollout status deployment/frontend -n vamora --timeout=180s
				'''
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
