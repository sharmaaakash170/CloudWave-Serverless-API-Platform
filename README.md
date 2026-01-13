
# Serverless CI/CD API Gateway Project

## Project Name
**CloudWave Serverless API Platform**

## Overview
This project demonstrates a production-style **serverless architecture** on AWS using:
- AWS Lambda (multiple functions)
- Amazon API Gateway (REST API)
- AWS IAM
- AWS CloudFormation (Infrastructure as Code)

The API exposes multiple endpoints backed by independent Lambda functions.

## Architecture
- Client calls API Gateway endpoint
- API Gateway routes request to Lambda
- Lambda executes business logic
- Response is returned to client

## API Endpoint
| Endpoint | Method | Description |
|--------|--------|-------------|
| /health | GET | Health check |

## Deploy Infrastructure
```bash
aws cloudformation deploy   --template-file cloudformation/template.yml   --stack-name demo-api-stack   --capabilities CAPABILITY_NAMED_IAM   --region us-east-1
```

## Get API URL
```bash
aws cloudformation describe-stacks   --stack-name demo-api-stack   --region us-east-1   --query "Stacks[0].Outputs"
```

## Test API
```bash
curl https://<api-id>.execute-api.us-east-1.amazonaws.com/dev/health
```

## Delete Infrastructure (Clean-up)
```bash
aws cloudformation delete-stack   --stack-name demo-api-stack   --region us-east-1
```

## Learning Outcomes
- Understand API Gateway + Lambda integration
- Learn CloudFormation fundamentals
- Understand deployments and stages
- Foundation for CI/CD and Blue/Green deployments

---
Built for learning and portfolio demonstration 🚀
