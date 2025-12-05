# Files of a module

## Module (users.module.ts) === each module contains ===> [Controller(users.controller.ts), Service(users.service.ts), Test File (users.controller.spec.ts), Entity(users.entity.ts)]

1. Controller (important)
   //Handle incoming http requests & routes them to appropriate handler

2. Service (important)
   //Contains the business logic for module. Handles data access, calculations and other core functions

3. Test File (optional)
   //contains the unit tests for the controllers to ensure its functionalities

4. Entities
   //This folder contain entities or schemas of the module. Defines the structure of database entities. Used when interacting with database like TypeORM

NOTE: We can interlink modules with each other
