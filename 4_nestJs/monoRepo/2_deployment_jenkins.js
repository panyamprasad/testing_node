//---> How deployment process will happen in your current IMS Project?
//      - In our project, we use GitHub, Jenkins, Turborepo, Nexus and Terraform for our CI/CD process.
//      - When a developer pushes code to GitHub, it triggers the Jenkins pipeline. Jenkins first installs the dependencies 
//        and runs unit tests. Since we use a monorepo with multiple services, we use Turborepo with filters to test and 
//        build only the required service.
//      - After a successful build, we generate the version and package the service as a ZIP artifact because our application
//        runs on AWS Lambda. Jenkins then publishes this versioned ZIP artifact to Nexus.
//      - After the CI process, Terraform is used for the deployment side. Terraform uses our infrastructure-as-code
//        configuration to update the required AWS resources and deploy the required application artifact/version to AWS Lambda.
//      - So, in simple terms, our flow is GitHub → Jenkins → Test → Build → Package → Nexus → Terraform → AWS Lambda."