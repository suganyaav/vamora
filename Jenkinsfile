
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out VAMORA source code'
                checkout scm
            }
        }

        stage('Verify Repository') {
            steps {
                echo 'VAMORA repository structure:'
                bat 'dir'
                bat 'dir vamora-frontend'
                bat 'dir vamora-backend'
            }
        }
    }

    post {
        success {
            echo 'VAMORA CI pipeline completed successfully!'
        }

        failure {
            echo 'VAMORA CI pipeline failed. Check the console output.'
        }
    }
}
