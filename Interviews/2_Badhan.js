// 1. cloudFormation Template configuration?
// 2. DynamoDB Index?
// 3. Asked to write the sample table creation about the notificationTable.. with GSI?
// 4. Asked about any & Unknown?
// 5. Asked about the Sns connection to lambda?
// 6. Asked about lambda and serverless?
// 7. Asked about Open API Specification?
// 8. Asked about Input validation in NestJs?
//      - For input validation in NestJS, I normally use DTOs with class-validator. I define rules such as IsNotEmpty,
//        IsEmail, and IsInt in the DTO. I enable ValidationPipe globally, usually with whitelist and transform. The request
//        is validated before it reaches the controller, and invalid input automatically returns a 400 Bad Request.

//DTO:
export class CreateUserDTO {
    @isString()
    firstName: string;

    @isString()
    lastName: string;

    @isString()
    email: string;

    @isNumber()
    age: number;
}
// 9. Asked about Cold Start?
// 10. Asked about API Gateway?