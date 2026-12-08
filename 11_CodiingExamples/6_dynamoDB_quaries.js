// Normal Query
const params = {
    TableName: 'Notification',
    KeyConditionExpression: 'notificationId = :notificationId',
    ExpressionAttributeValues:{
        ':notificationId' : '1'
    }
}

// Using Index
const params1 = {
    TableName: 'Notification',
    IndexName: 'NotificationIndex',
    KeyConditionExpression: 'notificationId = :notificationId',
    ExpressionAttributeValues:{
        ':notificationId' : '1',
    }
}
// Table Creation
const params2 = {
    TableName : 'Notification',
    KeySchema: [
        { AttributeName: 'notificationId',
            KeyType: 'HASH'
        },
        {AttributeName: 'userId',
            AttributeType: 'RANGE',
        }
    ],

    AttributeDefinitions: [
        { AttributeName: 'notificationId',
            AttributeType: 'S',
        },
        {
            AttributeName: 'userId',
            AttributeType: 'S'
        },
        {
            AttributeName: 'mediam',
            AttributeType: 'S'
        }
    ],

    GlobalSecondaryIndexes: [
        {
            IndexName: 'NotificationIndex',
            KeySchema:[
                {
                    AttributeName: 'medium',
                    AttributeType: 'S'
                }
            ],
            Projection: {
                ProjectionType: 'ALL'
            }
        }
    ],
    LocalSecondaryIndexes: [
        {
            IndexName: 'UserIdIndex',
            KeySchema: [
                {
                    AttributeName: 'notificationId',
                    KeyType: 'HASH'
                },
            ],
            Projection:{
                ProjectionType: 'ALL'
            }
        }
    ]
}