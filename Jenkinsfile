pipeline {
    agent any

    environment {
        GIT_CREDS = credentials('github-creds')  // Replace with your Jenkins credential ID
    }

    stages {
        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Ajay6-six/caterease-project.git',
                    credentialsId: "github-creds"
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t caterease-app .'
            }
        }

        stage('Run Docker Compose') {
            steps {
                sh 'docker-compose down || true'
                sh 'docker-compose up -d'
            }
        }
    }

    post {
        success {
            echo "CaterEase deployed successfully!"
        }
        failure {
            echo "Deployment failed."
        }
    }
}
