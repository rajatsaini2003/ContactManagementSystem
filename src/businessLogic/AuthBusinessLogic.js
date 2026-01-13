const statusCode = require('../utilities/statusCodes.json')
const AppError = require('../exceptions/AppError')
const RefreshToken = require('../database/models/refreshToken')
const NotFoundException = require('../exceptions/NotFoundException')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("node:crypto");
const SecurityException = require('../exceptions/SecurityException')
const JWT_SECRET_ACCESS = process.env.JWT_SECRET_ACCESS
const JWT_SECRET_REFRESH = process.env.JWT_SECRET_REFRESH
if (!JWT_SECRET_ACCESS || !JWT_SECRET_REFRESH) {
    throw new Error('JWT secrets are not configured. Please set JWT_SECRET_ACCESS and JWT_SECRET_REFRESH in .env file');
}

class AuthBusinessLogic{
    constructor(userRepository, refreshTokenRepository){
        this.userRepository= userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
    }
    async register(registerData) {
        if (!registerData) {
            throw new AppError('Invalid request payload', statusCode.clientError.BAD_REQUEST, "INVALID_BODY","CUSTOMER");
        }
        const { name, email, password } = registerData;

        // Business validation
        if (!name || !email || !password) {
            throw new AppError('Name, email and password are required', statusCode.clientError.BAD_REQUEST, "ALL_FIELDS_ARE_REQUIRED","BUSINESS");
        }

        // Check if user already exists
        const existingUser = await this.userRepository.findByEmail(email);

        if (existingUser) {
            throw new AppError('User already exists with this email', statusCode.clientError.CONFLICT, "USER_ALREADY_EXISTS","BUSINESS");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        //  Create user
        const user = await this.userRepository.create({
            name,
            email,
            password: hashedPassword
        });

        // Return safe response
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            role:user.role
        };
    }
    async login(loginData) {
        if (!loginData) {
            throw new AppError('Invalid request payload', statusCode.clientError.BAD_REQUEST,"INVALID_BODY","CUSTOMER");
        }
        const {email, password} = loginData;

        // Business validation
        if (!email || !password) {
            throw new AppError('Email and password are required', statusCode.clientError.BAD_REQUEST, "ALL_FIELDS_ARE_REQUIRED","CUSTOMER");
        }

        // Check if user exists
        const user = await this.userRepository.findByEmail(email);

        if(!user){
            throw new NotFoundException('User')
        }

        // compare passwords
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if(!isPasswordValid){
            throw new SecurityException("Incorrect Password");
        }
        const payload = {
            sub: user.id,
            role: user.role
        };


        // generate JWT token
        const accessToken = jwt.sign(payload, JWT_SECRET_ACCESS, {
            expiresIn: '15m'
        })
        const refreshToken = jwt.sign(payload, JWT_SECRET_REFRESH, {
            expiresIn: '7d'
        })

        // hash refresh token
        const tokenHash = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

        await this.refreshTokenRepository.create({
            userId: user.id,
            tokenHash,
            expiresAt: new Date(Date.now() + 7 * 24 * 60* 60 * 1000)
        })

        return {
            result: {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                },
                accessToken
            },
            refreshToken
        }
    }
}

module.exports = AuthBusinessLogic