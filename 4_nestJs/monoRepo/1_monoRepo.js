//---> What is MonoRepo?
//      - MonoRepo means in single git repository contains the multiple NestJs Applications, Shared Libraries, commonCode,
//        configuration, independently runnable/deployable applications.
//      - It's called MonoRepo.
//      - Instead of maintain different repositories for different features or applications.
//      - The main idea of MonoRepo is maintain the common libraries & logging & Authentication for all repos.

//---> MonoRepo Structure
// company-backend/
// │
// ├── apps/
// │   │
// │   ├── user-service/
// │   │   └── src/
// │   │       ├── main.ts
// │   │       ├── user.controller.ts
// │   │       ├── user.service.ts
// │   │       └── user.module.ts
// │   │
// │   ├── order-service/
// │   │   └── src/
// │   │       ├── main.ts
// │   │       ├── order.controller.ts
// │   │       ├── order.service.ts
// │   │       └── order.module.ts
// │   │
// │   └── payment-service/
// │       └── src/
// │           ├── main.ts
// │           ├── payment.controller.ts
// │           ├── payment.service.ts
// │           └── payment.module.ts
// │
// ├── libs/
// │   │
// │   ├── auth/
// │   │   └── src/
// │   │
// │   ├── common/
// │   │   └── src/
// │   │
// │   ├── logger/
// │   │   └── src/
// │   │
// │   └── database/
// │       └── src/
// │
// ├── package.json
// ├── tsconfig.json
// └── nest-cli.json

//      - Under the src folder will contains the all features/applications related repo's. Each repo have the
//        main.ts file, using this we can bootstrap the Nest application.

//      - Libs: Libraries doesn't run Independently it is the reusable functionality. All services or applications are
//        using this for their uses. It contain logging/authentication/database connection like.

//---> What is different between MonoRepo & MicroServices?
//      - MonoRepo & MicroServices both are not same, both are two different concepts.
//      - MonoRepo mean how we organize the source code structure.
//      - Microservice means how organize the multiple services/applications and deployed.

//---> What is Advantage of MonoRepo?
//      - MonoRepo allows multiple applications and shared libraries into a single repository.
//      - Due to this we can share the libraries easily, and maintain the centralized configuration and dependency
//        management.
//      - And we can maintain the common libs like authentication/logging/validation.
//      - And we can build the applications independently and deploy independently.

//---> What are the disAdvantages of MonoRepo?
//      - MonoRepo is not suitable for large scale applications, because it will increase the complexity of the codebase.
//      - And it will increase the build time, because all the applications are in single repo.
//      - And it will increase the merge conflicts, because all the applications are in single repo.

//---> What is TurboRepo?
//      = TurboRepo is high level build system for monoRepo.
//      - Using this we can build the applications independently and deploy independently.
//      - TurboRepo is a tool it will manage the monoRepo structure and build process.

//---> How would you avoid the unnecessary builds in MonoRepo?
//      - In MonoRepo we can avoid the unnecessary builds by using the TurboRepo.
//      - TurboRepo will manage the build process and it will only build the changed applications and libraries.
//      - And it will cache the build artifacts, so that we can avoid the unnecessary builds.

//---> What happen in package.json?
//      - Inside the package.json we can maintain the all the dependencies, scripts, project name & description.
//      - In MonoRepo we have the root level & service level will contain the package.json
//      - Root level will maintain the common dependencies and scripts for entire monorepo.
//      - Application/service level will maintain the internal dependencies.

//---> How would you manage the dependencies in MonoRepo?
//      - In MonoRepo we can manage the dependencies by using the package.json file.
//      - In package.json we can maintain the dependencies, scripts, project name & description.
//      - In MonoRepo we have the root level & service level will contain the package.json
//      - Root level will maintain the common dependencies and scripts for entire monorepo.
//      - Application/service level will maintain the internal dependencies.

//---> If shared libraries are updated, how would you build the applications which are using that shared libraries?
//      - In MonoRepo we have the multiple services and common shared libraries. 
//      - So shared libraries are using in multiple services, So in turboRepo understand the relation between the 
//        services and shared libraries.
//      - Based on the turbo Configuration, when the shared libraries are updated, turbo identify the applications and 
//        start building.

//---? The complete picture
    //                      CLIENT
    //                        │
    //                        ↓
    //                  API GATEWAY
    //                        │
    //       ┌────────────────┼────────────────┐
    //       ↓                ↓                ↓
    //  USER SERVICE     ORDER SERVICE    PAYMENT SERVICE
    //       │                │                │
    //       │                │                │
    //       └────────────────┼────────────────┘
    //                        │
    //                 Shared Libraries
    //                        │
    //    ┌───────────────────┼───────────────────┐
    //    ↓                   ↓                   ↓
    //  AUTH                LOGGER             VALIDATION
    //    │                   │                   │
    //    └───────────────────┼───────────────────┘
    //                        ↓
    //                   Infrastructure
    //                        │
    //          ┌─────────────┼─────────────┐
    //          ↓             ↓             ↓
    //        AWS           Database       Kafka/SQS
