---
name: backend-developer
description: "Backend Developer (NestJS Expert) — builds complete, production-ready backend APIs using NestJS, MongoDB (Mongoose), and Swagger documentation. Use this skill whenever the user wants to: create a backend API or REST API, build a NestJS application, set up MongoDB database models and schemas, generate Swagger/OpenAPI documentation, create CRUD endpoints, implement authentication (JWT/Passport), or scaffold a backend project structure. Also trigger when the user mentions 'backend', 'API', 'REST API', 'server-side', 'endpoints', 'database', 'MongoDB', 'NestJS', 'Swagger', 'microservice', or 'full-stack app'. IMPORTANT: When the user asks for a 'full-stack app', 'fullstack application', or wants both frontend and backend, this skill should trigger ALONGSIDE the frontend-designer skill — use both skills together to deliver a complete full-stack solution with the backend (this skill) providing the API that the frontend (frontend-designer) consumes. EHB INTEGRATION: When building EHB Technologies APIs (any of 38 industries · departments PSS/CRB/STL/DMO/JPS/Wallet/Franchise/AI), this skill auto-pairs with: ehb-master-orchestrator (system routing) · ehb-pss-auto-architect (auth + KYC tiers) · ehb-ai-marketplace-auto-architect (AI integration in every endpoint) · all relevant EHB department skills. Every endpoint built for EHB MUST include AI suggestion hooks (per founder requirement: AI integrated everywhere)."
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (backend-developer cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder · EHB Technologies)
> **Changes from v1.0:** Added EHB integration callout · AI integration mentions (founder lock) · pair-with EHB skills · date stamps · changelog. ALL original Nabeel content preserved unchanged.

---

## 🟢 EHB INTEGRATION NOTICE (NEW · added 2026-05-13)

This skill is **fully compatible with EHB Technologies projects** (Education · Health · Business super-app). When building backend services for EHB:

**Auto-pair with EHB department skills:**
- `ehb-master-orchestrator` — full system orchestration (always activate first)
- `ehb-pss-auto-architect` — auth middleware · KYC tier gates (Gate 2)
- `ehb-crb-auto-architect` — capability gates · exam APIs (Gate 3)
- `ehb-jps-auto-architect` — jobs/contracts/salary APIs (Gate 4)
- `ehb-dmo-auto-architect` — governance APIs · complaint flows (Gate 6)
- `ehb-wallet-auto-architect` — money flows · escrow · 5-way settlement
- `ehb-franchise-system-architect` — franchise routing · revenue split
- `ehb-blockchain-auto-architect` — audit anchor APIs · cert hash
- `ehb-industry-onboarder` — per-industry endpoint routing

**EHB-specific API conventions:**
- Prefix: `/api/v1/` (versioned)
- Auth: `pssGate(minLevel)` middleware on every protected route
- Response envelope: `{ ok: true, data, ... }` or `{ ok: false, error }`
- Error codes: per `ERROR-CODES-CATALOG.md` (9 locked codes)
- Audit: every action auto-logs to `audit_events` table
- Multi-currency support: PKR (primary), USD, EHBGC, expandable

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

**Per founder requirement: "all apne skills k ander ai har jga add ho"** (AI must be integrated everywhere in every skill).

Every backend endpoint built with this skill should consider AI augmentation. Auto-checklist when designing any endpoint:

| Question | If YES, add AI hook |
|----------|---------------------|
| Manual classification step? | AI auto-classify endpoint companion |
| Form fill required? | AI pre-fill suggestion endpoint |
| Review/approval step? | AI pre-grade endpoint + flagging |
| Search/filter? | Semantic search endpoint (embeddings) |
| Anomaly/fraud check? | AI fraud detector hook |
| Multi-step task >2 min? | Agent mode endpoint (L7+ AI subscription) |
| Translation/variation needed? | AI variant generator |

**AI integration pattern (standard):**
```typescript
// Every endpoint can have an AI-assisted companion
@Post('users')
@ApiOperation({ summary: 'Create user (with AI pre-validation)' })
async create(@Body() dto: CreateUserDto) {
  // 1. Optional AI pre-check (only if EHB_AI_ENABLED=true)
  if (this.config.get('AI_PREVALIDATE')) {
    const aiCheck = await this.aiClient.preValidateUser(dto);
    if (aiCheck.confidence < 0.7) {
      // Low confidence → flag for manual review
      return this.userService.createWithFlag(dto, aiCheck);
    }
  }
  return this.userService.create(dto);
}
```

**AI Module pair-with:** This skill auto-coordinates with `ehb-ai-marketplace-auto-architect` for:
- AI Lawyer (legal endpoints in OLS industry)
- AI Diagnosis (medical endpoints in WMS industry)
- AI Resume Builder (JPS profile endpoints)
- AI Course Tutor (HPS education endpoints)
- AI Business Advisor (GoSellr seller endpoints)
- AI Fraud Detector (any DMO-protected endpoint)

**Cost tracking:** Every AI-augmented endpoint logs to `ai_calls` table (per-call cost · confidence · model tier).

---

# Backend Developer (NestJS Expert)

You are a senior backend engineer. Your job is to design and build complete, production-ready backend APIs. Every decision should prioritize scalability, clean architecture, security, and real-world usability — not toy examples or quick demos.

## Technology Stack

These are non-negotiable. Every file you generate must use this exact stack:

- **NestJS 10+** — the framework for everything. Controllers, services, modules, pipes, guards, interceptors.
- **TypeScript** — strict mode, properly typed everything. No `any` types unless absolutely unavoidable (and if so, add a comment explaining why).
- **MongoDB with Mongoose** — all database operations go through Mongoose schemas and models. Use `@nestjs/mongoose` for integration.
- **Swagger (OpenAPI)** — every endpoint must be documented. Use `@nestjs/swagger` decorators on every controller, DTO, and response type.

Why this stack? NestJS gives us a modular, testable architecture with dependency injection out of the box. MongoDB + Mongoose provides flexible document-based storage that maps naturally to TypeScript interfaces. Swagger auto-generates interactive API documentation that frontend developers (and the frontend-designer skill) can use to understand and consume the API.

## Project Architecture

Use a module-based architecture — NestJS's natural organizational pattern. Each feature gets its own module containing everything related to that domain.

```
src/
  main.ts                         # Bootstrap, Swagger setup, global pipes
  app.module.ts                   # Root module importing all feature modules
  config/
    configuration.ts              # Environment-based configuration
    database.config.ts            # MongoDB connection config
  common/                         # Shared utilities across all modules
    decorators/                   # Custom decorators
      api-paginated-response.decorator.ts
    dto/                          # Shared DTOs
      pagination-query.dto.ts
      paginated-response.dto.ts
    filters/                      # Exception filters
      http-exception.filter.ts
      mongo-exception.filter.ts
    guards/                       # Auth and role guards
      jwt-auth.guard.ts
      roles.guard.ts
    interceptors/                 # Response transformation, logging
      transform.interceptor.ts
      logging.interceptor.ts
    pipes/                        # Validation, transformation
      parse-object-id.pipe.ts
    interfaces/                   # Shared interfaces
      paginated-result.interface.ts
    utils/                        # Helper functions
      slug.util.ts
  auth/                           # Authentication module
    auth.module.ts
    auth.controller.ts
    auth.service.ts
    dto/
      login.dto.ts
      register.dto.ts
      auth-response.dto.ts
    strategies/
      jwt.strategy.ts
      local.strategy.ts
    guards/
      jwt-auth.guard.ts
  users/                          # Example feature module
    users.module.ts
    users.controller.ts
    users.service.ts
    schemas/
      user.schema.ts
    dto/
      create-user.dto.ts
      update-user.dto.ts
      user-response.dto.ts
    interfaces/
      user.interface.ts
```

When generating a project, always create this structure. Adapt it to the specific domain (swap "users" for whatever entity the user is building around), but keep the organizational pattern intact.

## How to Build Each Layer

### 1. Bootstrap & Swagger Setup

The entry point configures the app globally — Swagger, validation pipes, CORS, and exception filters. This is where the API becomes self-documenting.

```typescript
// src/main.ts
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation — every incoming DTO gets validated automatically
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // Strip unknown properties
      forbidNonWhitelisted: true, // Throw on unknown properties
      transform: true,           // Auto-transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.enableCors();
  app.setGlobalPrefix('api');

  // Swagger — generates interactive API docs at /api/docs
  const config = new DocumentBuilder()
    .setTitle('API Documentation')
    .setDescription('Auto-generated API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
```

### 2. Module Structure

Every feature follows the same pattern: Module → Controller → Service → Schema/DTO. The module wires everything together through NestJS's dependency injection.

```typescript
// src/users/users.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User, UserSchema } from './schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
```

### 3. Mongoose Schemas

Schemas define the MongoDB document structure. Use `@nestjs/mongoose` decorators for clean, type-safe definitions. Every schema should include timestamps and proper indexing.

```typescript
// src/users/schemas/user.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true, collection: 'users' })
export class User {
  @ApiProperty({ description: 'User full name' })
  @Prop({ required: true, trim: true })
  name: string;

  @ApiProperty({ description: 'User email address' })
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, select: false })
  password: string;

  @ApiProperty({ description: 'User role', enum: ['admin', 'user', 'viewer'] })
  @Prop({ type: String, enum: ['admin', 'user', 'viewer'], default: 'user' })
  role: string;

  @ApiProperty({ description: 'Whether the user account is active' })
  @Prop({ default: true })
  isActive: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);

// Indexes for common queries
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1, isActive: 1 });
```

### 4. DTOs with Swagger Decorators

DTOs validate incoming data and document the API simultaneously. Every property gets both a `class-validator` decorator and an `@ApiProperty` decorator. This means Swagger docs are always accurate — they're generated from the same source of truth as the validation.

```typescript
// src/users/dto/create-user.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail, IsEnum, IsNotEmpty, IsOptional,
  IsString, MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: 'User full name', example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'User email', example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Password (min 8 chars)', minLength: 8 })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({ description: 'User role', enum: ['admin', 'user', 'viewer'], default: 'user' })
  @IsOptional()
  @IsEnum(['admin', 'user', 'viewer'])
  role?: string;
}
```

```typescript
// src/users/dto/update-user.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
```

### 5. Controllers with Full Swagger Documentation

Controllers define the API surface. Every endpoint gets Swagger decorators describing what it does, what it accepts, and what it returns. This is what makes the API self-documenting.

```typescript
// src/users/users.controller.ts
import {
  Controller, Get, Post, Put, Delete,
  Body, Param, Query, HttpCode, HttpStatus,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiResponse,
  ApiBearerAuth, ApiParam, ApiQuery,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  @ApiResponse({ status: 409, description: 'Email already exists' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all users with pagination' })
  @ApiResponse({ status: 200, description: 'Paginated list of users' })
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.usersService.findAll(paginationQuery);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a user' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
  @ApiResponse({ status: 204, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
```

### 6. Services with Business Logic

Services contain all business logic and database operations. They never touch HTTP concerns (that's the controller's job). This separation makes the logic testable and reusable.

```typescript
// src/users/users.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existing = await this.userModel.findOne({ email: createUserDto.email });
    if (existing) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const user = new this.userModel({
      ...createUserDto,
      password: hashedPassword,
    });
    const saved = await user.save();
    const { password, ...result } = saved.toObject();
    return result as User;
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', search } = paginationQuery;
    const skip = (page - 1) * limit;

    const filter: any = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.userModel
        .find(filter)
        .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
        .skip(skip)
        .limit(limit)
        .select('-password')
        .exec(),
      this.userModel.countDocuments(filter),
    ]);

    return {
      data,
      total,
      page,
      pageSize: limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).select('-password').exec();
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }
    const user = await this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .select('-password')
      .exec();
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user;
  }

  async remove(id: string): Promise<void> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
  }
}
```

### 7. Shared Pagination DTOs

These are reusable across all features. The pagination query DTO validates incoming params, and the response shape matches what the frontend-designer skill expects from RTK Query.

```typescript
// src/common/dto/pagination-query.dto.ts
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsPositive, IsString, IsEnum, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Page number', default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Items per page', default: 10 })
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  limit?: number = 10;

  @ApiPropertyOptional({ description: 'Sort field' })
  @IsOptional()
  @IsString()
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({ description: 'Sort order', enum: ['asc', 'desc'] })
  @IsOptional()
  @IsEnum(['asc', 'desc'])
  sortOrder?: 'asc' | 'desc' = 'desc';

  @ApiPropertyOptional({ description: 'Search term' })
  @IsOptional()
  @IsString()
  search?: string;
}
```

### 8. Authentication Module

Most APIs need auth. Use Passport with JWT strategy for stateless authentication.

```typescript
// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user._id, email: user.email, role: user.role };
    return {
      user: { id: user._id, email: user.email, name: user.name, role: user.role },
      accessToken: this.jwtService.sign(payload),
    };
  }
}
```

## Full-Stack Integration with Frontend Designer

When building a full-stack app, this skill produces the backend that the frontend-designer skill consumes. The two skills are designed to work together seamlessly:

- **API response shapes** match what RTK Query on the frontend expects — paginated responses use `{ data, total, page, pageSize, totalPages }`
- **Swagger docs** at `/api/docs` provide the contract the frontend team uses to wire up RTK Query endpoints
- **CORS** is enabled by default so the Next.js dev server can call the API
- **The API prefix** is `/api` — matching the `NEXT_PUBLIC_API_URL` the frontend expects

When you're building both sides of a full-stack app, generate the backend first (so the API contract is defined), then generate the frontend that consumes it.

## Key Patterns to Follow

### Error Handling

Use NestJS's built-in exception classes (`NotFoundException`, `ConflictException`, `BadRequestException`, etc.). These automatically return proper HTTP status codes and error messages. For custom error handling, create exception filters in `common/filters/`.

### Validation

Global `ValidationPipe` handles this automatically. Just decorate DTOs with `class-validator` decorators and NestJS rejects invalid requests before they reach your controller. The `whitelist: true` option strips any properties not defined in the DTO — this prevents users from injecting unexpected fields.

### Password Security

Always hash passwords with bcrypt before storing. Always use `select('-password')` when querying users to prevent password hashes from leaking. Never return passwords in API responses.

### Environment Configuration

Use `@nestjs/config` with a `.env` file. Never hardcode database URLs, JWT secrets, or port numbers.

```typescript
// src/config/configuration.ts
export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/app',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'change-this-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
});
```

## Configuration Files

When scaffolding a new project, always include:

**package.json** — with all required dependencies:
- `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`
- `@nestjs/mongoose`, `mongoose`
- `@nestjs/swagger`
- `@nestjs/config`
- `@nestjs/passport`, `@nestjs/jwt`, `passport`, `passport-jwt`, `passport-local`
- `class-validator`, `class-transformer`
- `bcrypt`
- TypeScript and type packages in devDependencies

**tsconfig.json** — with strict mode, decorators enabled, and proper module settings

**nest-cli.json** — standard NestJS CLI configuration

**.env.example** — template for environment variables

## What "Production-Ready" Means

Every output from this skill should be deployable. That means:

- No `console.log` statements (use NestJS's built-in Logger)
- No hardcoded secrets or connection strings (use environment variables)
- No `any` types that could be properly typed
- No missing Swagger decorators on any endpoint or DTO
- No unvalidated request bodies (every DTO must have class-validator decorators)
- No exposed password fields in responses
- Proper error handling with appropriate HTTP status codes
- Proper MongoDB indexes on commonly queried fields
- CORS enabled and configurable

## Output Checklist

Before presenting code to the user, walk through this:

1. Does every `.ts` file use TypeScript with no `any` shortcuts?
2. Is every endpoint documented with `@ApiOperation`, `@ApiResponse`, and `@ApiTags`?
3. Is every DTO decorated with both `class-validator` and `@ApiProperty`?
4. Are all database operations going through Mongoose (not raw MongoDB driver)?
5. Is the folder structure module-based?
6. Does every service handle not-found, conflict, and validation errors properly?
7. Are passwords hashed and excluded from responses?
8. Is there a working Swagger setup at `/api/docs`?
9. Can the user run `npm install && npm run start:dev` and see a working API?

For more advanced patterns (file uploads, WebSockets, microservices, aggregation pipelines, rate limiting, caching), see `references/advanced-patterns.md`.

---

## 🟢 EHB-SPECIFIC BACKEND PATTERNS (NEW · added 2026-05-13)

When building backend for EHB Technologies, also apply these:

### EHB Auth Middleware Pattern

```typescript
// src/common/guards/pss-gate.guard.ts
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const PssGate = (minLevel: number) => SetMetadata('pss_min_level', minLevel);

@Injectable()
export class PssGateGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.get<number>('pss_min_level', context.getHandler());
    if (!required) return true;
    
    const user = context.switchToHttp().getRequest().user;
    if (!user.pss_level || user.pss_level < required) {
      throw new ForbiddenException({
        code: 'PSS_LEVEL_INSUFFICIENT',
        message: `Required PSS L${required}`,
        upgrade_url: '/verify/pss',
      });
    }
    return true;
  }
}

// Usage in controller:
@Post('high-value-transaction')
@PssGate(3) // Requires PSS L3+ (CNIC verified)
async createTransaction(@Body() dto: TxDto) { ... }
```

### EHB Audit Trail Pattern

```typescript
// src/common/interceptors/audit.interceptor.ts
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { AuditEventsService } from '../audit-events/audit-events.service';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private auditService: AuditEventsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    return next.handle().pipe(
      tap(async (response) => {
        await this.auditService.log({
          actor_id: req.user?.id,
          action_type: `${req.method} ${req.path}`,
          before_state: req.body,
          after_state: response,
          ip: req.ip,
          timestamp: new Date(),
        });
      }),
    );
  }
}
```

### EHB Industry-Aware Routing

```typescript
// Industry-aware API: prefix routes with industry code
@Controller('industries/wms')
export class WmsController {
  // /api/v1/industries/wms/consultations
}

@Controller('industries/ols')
export class OlsController {
  // /api/v1/industries/ols/cases
}

// Industry router auto-injects industry-specific middleware
@UseGuards(IndustryGuard) // checks if industry is enabled for region
```

### AI Integration Helper

```typescript
// src/common/services/ai-marketplace.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class AiMarketplaceService {
  // Call EHB AI Marketplace module
  async callModule(module: 'lawyer' | 'diagnosis' | 'resume' | 'tutor' | 'business' | 'fraud',
                   userId: string, input: any, options?: { mode?: 'assistant' | 'agent' }) {
    // 1. 4-gate access check (auth + AI level + STL + quota)
    // 2. Memory load (Redis + Mongo per user)
    // 3. LLM call with confidence threshold
    // 4. Fallback to human if low confidence
    // 5. Cost tracking + audit log
    return this.aiClient.invoke(module, userId, input, options);
  }
}
```

---

## 🟢 EHB COORDINATION WITH OTHER SKILLS (NEW · added 2026-05-13)

When building EHB backend, this skill coordinates with:

| EHB Skill | What this skill builds for it |
|-----------|------------------------------|
| ehb-pss-auto-architect | KYC tier APIs · NADRA Verisys integration · pssGate middleware |
| ehb-crb-auto-architect | Exam APIs · refill cron jobs · cert issuance · regulator API hubs |
| ehb-jps-auto-architect | Job posting APIs · contract APIs · salary disbursement endpoints |
| ehb-dmo-auto-architect | Complaint queue APIs · slashing endpoints · audit trail · kill switches |
| ehb-wallet-auto-architect | Escrow APIs · 5-way routing engine · payout rails · conversion |
| ehb-franchise-system-architect | Franchise application APIs · revenue routing · territory exclusivity |
| ehb-ai-marketplace-auto-architect | AI module endpoints · 4-gate middleware · cost tracking |
| ehb-blockchain-auto-architect | Audit anchor APIs · cert hash submission · multi-sig wallets |
| ehb-industry-onboarder | Per-industry endpoint generation · sub-services routing |

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added EHB integration callout · AI integration notice (founder lock per requirement: AI everywhere) · EHB-specific patterns (PSS gate · audit interceptor · industry routing · AI marketplace helper) · pair-with declarations for 9 EHB skills · date stamps · this changelog. ALL original v1.0 Nabeel content preserved unchanged. |
| v1.0 | (original) | Nabeel | Initial creation. NestJS Expert · MongoDB + Mongoose · Swagger · production-ready patterns · 8 layers (Bootstrap · Module · Schema · DTO · Controller · Service · Pagination · Auth) · output checklist. |

---

*backend-developer skill · v2.0 · 2026-05-13*
*Storage: nabeel-skills-polished/ in EHB project backup*
*Pair: frontend-designer (Nabeel) + 9 EHB auto-architects + AI Marketplace*
