const AWS = require("aws-sdk");
const secretsManager = new AWS.SecretsManager();

exports.handler = async () => {
    const secret = await secretsManager.getSecretValue({
        SecretId: "demo/app/config"
    }).promise();

    return {
        statusCode: 200,
        body: JSON.stringify({
            message: "Lambda API working",
            secret: JSON.parse(secret.SecretString)
        })
    };
};
