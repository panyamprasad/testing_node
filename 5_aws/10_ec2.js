//---> EC2 Fundamentals: 
//---> What is EC2, why, when...?
//          - EC2 stands for Elastic Compute Cloud.
//          - EC2 is AWS server using this we can create the virtual servers in Cloud.
//          - We can crate the Virtual servers, install software, deploy our nodeJs application and run it
//            without maintaining a physical server.
//

//---> Advantages & DisAdvantages of Ec2?
//     Advantages:
//          - Full Server Control: We can configure the Operating System and install required software.
//          - Flexible: It will support multiple OS and Instance Types.
//          - Scalability: We can increase or decrease the server capacity.
//          - Integration: We can integrate with S3, CloudWatch, IAM and other aws services.
//          - Multiple Workloads: It will support APIs, Websites, background jobs and applications.
//
//     DisAdvantages:
//          - Server Maintenance: We should manage OS updates and security patches.
//          - Security Responsibility: We have to configure firewall rules ans server access.
//          - Cost Management: Running unnecessary instances, can increase costs.
//          - Scaling: We have to configure the Auto Scaling, when we need automatic capacity management.
//

//---> What is disadvantages of EC2 compared to Lambda?
//          - With EC2 we need to manage the servers, Operating System, security, autoScaling Configuration.
//          - With Lambda, AWS manages the underlying server infrastructure.
//          - EC2 required more operational maintenance.
//
//-----------------------------------------------------------------------------------------------------------------
//
//---> EC2 Architecture?
//      - During the EC2 Architecture there are multiple components are available.
//
//      - AMI: Amazon Machine Image:
//          - AMI is a template use this to lunch the EC2 Instance.
//          - It contains the OS and required configurations to start the server.
//          - We can create the custom AMI, and use the same configurations we can lunch the different EC2 instances.

//      - Instance Types:
//          - Instance types means how much computing power your server gets.
//          - There are different Instance family types will be there.
//          - Based on our requirement, and application required, memory size, cpu-intensive purpose will choose.
//          - Coming to the Instance types:
//              1. T-Family:
//                      - It will be less cost.
//                      - Will use T Instances when we have lower-traffic applications. Mostly will use this in dev/test environments.
//
//              2. M-Family:
//                      - We'll use the M-family in production when we have continuous traffic and need full CPU performance.
//
//              3. C-Family:
//                      - Use the cpu-bound tasks like batch processing, video/media transcoding, build servers, high performance system.
//
//              4. R-Family:
//                      - Use for memory-bound tasks like caching, large Relational/NoSql Databases.
//
//              5. I-Family: Storage purpose.
//
//              6. G-Family: GPU-based workloads.
//
//         ===>> Interview question: How do you select an EC2 instance type for an application?
//              - First will understand the application and what we need exactly, like heavy processing, high memory,
//                  fast disk speed and graphics.
//              - If it's new app, we don't what we need exactly, then will go with general purpose instances like M or T.
//              - Once we test the application with real traffic, then will decide which one will be suitable for us.
//              - If CPU is high will go with C-Family.
//              - If memory is high need more Ram will go with R-Family.
//              - If disk speed is slow, will prefer I-Family.
//              - Will choose better speed with a lower cost and newer version.
//

//      - Security Group:
//          - Security Group is a virtual firewall in AWS.
//          - It will control the incoming and outgoing traffic to an EC2 Instance.
//          - For example we deploy a NodeJs Application on EC2, I can allow port 443 for HTTPs traffic, port 22 for SSH traffic,
//            It will restrict unwanted traffic.
//          - It will provide the additional security of EC2 Instance.
//
//          - Qus: Deployed a Node.js application on EC2, but I cannot access it from the browser. What will you check?
//                  - First will check whether the nodeJs application is running properly.
//                  - Then will check whether the security group inbound rules and verify whether the PORT is allowing or not.
//                  - And will check whether the EC2 network configuration allows public access.

//      - EBS- Elastic Block Store:
//          - EBS is block storage of EC2 Instance.
//          - Think of it is a hard disk of EC2.
//          - Use this to store application files, logs and data.
//          - It should be store the data after complete the server life time.

//      - Key Pair:
//          - Key Pair is used to securely connect to the EC2 instance.
//          - For Linux instances commonly use SSH.

//      - IAM Role:
//          - Use this we can provide the permissions to EC2 to get the AWS resources like S3, dynamoDb etc...

//      - UserData:
//          - User Data is a script, it will add during the EC2 instance creation.
//          - This script contains the automating initial server configuration.
//          - Automatically install Node.js and run the application.
//
//-----------------------------------------------------------------------------------------------------------------
//
