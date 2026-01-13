const AppError = require('../../exceptions/AppError')
const NotFoundException = require('../../exceptions/NotFoundException')
const bcrypt = require("bcryptjs");
const SecurityException = require('../../exceptions/SecurityException')
const {
    generateAccessToken,
    generateRefreshToken
} = require('../../middleware/auth');
const { StatusCodes } = require('http-status-codes');


class AuthBusinessLogic{
    constructor(userRepository){
        this.userRepository= userRepository;
    }
    async register(registerData) {
        if (!registerData) {
            throw new AppError('Invalid request payload', StatusCodes.BAD_REQUEST, "INVALID_BODY","CUSTOMER");
        }
        const { name, email, password } = registerData;

        // Business validation
        if (!name || !email || !password) {
            throw new AppError('Name, email and password are required', StatusCodes.BAD_REQUEST, "ALL_FIELDS_ARE_REQUIRED","BUSINESS");
        }

        // Check if user already exists
        const existingUser = await this.userRepository.findByEmail(email);

        if (existingUser) {
            throw new AppError('User already exists with this email', StatusCodes.CONFLICT, "USER_ALREADY_EXISTS","BUSINESS");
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
            throw new AppError('Invalid request payload', StatusCodes.BAD_REQUEST,"INVALID_BODY","CUSTOMER");
        }
        const {email, password} = loginData;

        // Business validation
        if (!email || !password) {
            throw new AppError('Email and password are required', StatusCodes.BAD_REQUEST, "ALL_FIELDS_ARE_REQUIRED","CUSTOMER");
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
        const accessToken = generateAccessToken(payload)
        const refreshToken = generateRefreshToken(payload)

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