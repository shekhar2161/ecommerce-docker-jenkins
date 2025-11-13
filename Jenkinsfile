pipeline {
  agent any
  environment {
    IMAGE_PREFIX = "yourdockerhubusername/ecom"
    BACKEND_IMAGE = "${IMAGE_PREFIX}-backend"
    FRONTEND_IMAGE = "${IMAGE_PREFIX}-frontend"
  }
  stages {
    stage('Checkout'){
      steps { checkout scm }
    }
    stage('Build Backend Image'){
      steps{
        dir('backend'){
          sh "docker build -t ${BACKEND_IMAGE}:${BUILD_NUMBER} ."
        }
      }
    }
    stage('Build Frontend Image'){
      steps{
        dir('frontend'){
          sh "docker build -t ${FRONTEND_IMAGE}:${BUILD_NUMBER} ."
        }
      }
    }
    stage('Run Tests'){
      steps{
        sh "echo running tests..."
      }
    }
    stage('Push Images'){
      steps{
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]){
          sh "echo $DH_PASS | docker login -u $DH_USER --password-stdin"
          sh "docker tag ${BACKEND_IMAGE}:${BUILD_NUMBER} ${BACKEND_IMAGE}:latest"
          sh "docker tag ${FRONTEND_IMAGE}:${BUILD_NUMBER} ${FRONTEND_IMAGE}:latest"
          sh "docker push ${BACKEND_IMAGE}:${BUILD_NUMBER}"
          sh "docker push ${FRONTEND_IMAGE}:${BUILD_NUMBER}"
          sh "docker push ${BACKEND_IMAGE}:latest"
          sh "docker push ${FRONTEND_IMAGE}:latest"
        }
      }
    }
    stage('Deploy to Target'){
      steps{
        withCredentials([sshUserPrivateKey(credentialsId: 'deploy-ssh', keyFileVariable: 'SSH_KEY', usernameVariable: 'SSH_USER')]){
          sh "scp -i $SSH_KEY docker-compose.yml $SSH_USER@your.target.host:/home/$SSH_USER/docker-compose.yml"
          sh "ssh -i $SSH_KEY $SSH_USER@your.target.host 'docker-compose -f /home/$SSH_USER/docker-compose.yml pull && docker-compose -f /home/$SSH_USER/docker-compose.yml up -d'"
        }
      }
    }
  }
}
