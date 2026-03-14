# Spring Boot Auth Service

基于 Spring Boot 3.2 + Java 17 的认证服务，使用 JWT 进行身份验证。

## 技术栈

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security 6**
- **JWT (io.jsonwebtoken 0.12.3)**
- **Maven**
- **Lombok**

## 功能特性

- ✅ 用户注册
- ✅ 用户登录
- ✅ JWT Access Token + Refresh Token
- ✅ Token 刷新机制
- ✅ 基于角色的访问控制 (USER/ADMIN)
- ✅ 密码加密 (BCrypt)
- ✅ 全局异常处理
- ✅ 输入验证

## API 端点

### 公开端点 (无需认证)

| 方法 | 路径 | 描述 |
|------|------|------|
| POST | `/api/auth/register` | 用户注册 |
| POST | `/api/auth/login` | 用户登录 |
| POST | `/api/auth/refresh` | 刷新 Token |

### 受保护端点 (需要认证)

所有其他 `/api/**` 端点需要在请求头中携带 JWT Token：
```
Authorization: Bearer <your-jwt-token>
```

## 快速开始

### 环境要求

- Java 17+
- Maven 3.8+

### 配置

在 `src/main/resources/application.yml` 中配置 JWT 密钥：

```yaml
jwt:
  secret: your-256-bit-secret-key-change-in-production
  expiration: 86400000  # 24 hours
  refresh-expiration: 604800000  # 7 days
```

或使用环境变量：
```bash
export JWT_SECRET=your-secret-key
export JWT_EXPIRATION=86400000
```

### 构建

```bash
mvn clean package
```

### 运行

```bash
java -jar target/springboot-auth-service-1.0.0-SNAPSHOT.jar
```

或使用 Maven：
```bash
mvn spring-boot:run
```

## API 使用示例

### 1. 注册用户

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

响应：
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 86400000,
  "username": "testuser"
}
```

### 2. 登录

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### 3. 访问受保护资源

```bash
curl http://localhost:8080/api/protected \
  -H "Authorization: Bearer <your-access-token>"
```

### 4. 刷新 Token

```bash
curl -X POST http://localhost:8080/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "your-refresh-token"
  }'
```

## 项目结构

```
src/
├── main/
│   ├── java/com/rowe/auth/
│   │   ├── AuthServiceApplication.java    # 主应用类
│   │   ├── config/                        # 配置类
│   │   │   └── SecurityConfig.java
│   │   ├── controller/                    # REST 控制器
│   │   │   └── AuthController.java
│   │   ├── dto/                           # 数据传输对象
│   │   │   └── AuthDTO.java
│   │   ├── exception/                     # 异常处理
│   │   │   └── GlobalExceptionHandler.java
│   │   ├── model/                         # 实体类
│   │   │   └── User.java
│   │   ├── repository/                    # 数据访问层
│   │   │   └── UserRepository.java
│   │   ├── security/                      # 安全相关
│   │   │   ├── JwtUtils.java
│   │   │   └── JwtAuthenticationFilter.java
│   │   └── service/                       # 业务逻辑层
│   │       ├── AuthService.java
│   │       └── CustomUserDetailsService.java
│   └── resources/
│       └── application.yml
└── test/
    └── java/com/rowe/auth/
        └── AuthServiceApplicationTests.java
```

## 测试

```bash
mvn test
```

## 安全建议

1. **生产环境**：务必修改 `jwt.secret` 为强随机密钥
2. **HTTPS**：生产环境必须使用 HTTPS
3. **密钥轮换**：定期轮换 JWT 密钥
4. **Token 过期**：根据业务需求调整 token 过期时间

## License

MIT
