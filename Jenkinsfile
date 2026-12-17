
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

        stage('API Gateway Build') {
            steps {
                echo 'Building VAMORA API Gateway'

                dir('vamora-backend/api-gateway') {
                    bat 'mvnw.cmd clean package'
                }
            }
        }

        
	stage('Auth Service Build') {
	    steps {
	        echo 'Building VAMORA Auth Service'
	
	        withCredentials([
 	           string(credentialsId: 'vamora-db-password', variable: 'DB_PASSWORD'),
 	           file(credentialsId: 'vamora-jwt-private-key', variable: 'JWT_PRIVATE_KEY_FILE')
 	       ]) {
 	           dir('vamora-backend/auth-service') {
 	               bat 'set "JWT_PRIVATE_KEY_PATH=%JWT_PRIVATE_KEY_FILE%" && mvnw.cmd clean package'
  	          }
 	       }
 	   }
	}


        stage('Product Service Build') {
            steps {
                echo 'Building VAMORA Product Service'
		withCredentials([
          	    string(credentialsId: 'vamora-db-password', variable: 'DB_PASSWORD')
		   
      		  ]) {
                	dir('vamora-backend/product-service') {
                 	   bat 'mvnw.cmd clean package'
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
                        withCredentials([
                            string(credentialsId: 'sonar-token', variable: 'SONAR_TOKEN')
                        ]) {
                            bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
                        }
                    }
                }
            }
        }

    }

    post {
        success {
            echo 'VAMORA frontend, service wiht secrets and discovery server builds completed successfully!'
        }

        failure {
            echo 'VAMORA CI pipeline failed. Check the console output.'
        }
    }
}
