const AppError = require('../../exceptions/AppError')
const NotFoundException = require('../../exceptions/NotFoundException')
const bcrypt = require("bcryptjs");
const SecurityException = require('../../exceptions/SecurityException')
const {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken
} = require('../../middleware/auth');
const { StatusCodes } = require('http-status-codes');
const {userActivityLogger, ACTION_TYPE_CONSTANTS} = require('../../helpers/userActivityLogger')

class AuthBusinessLogic{
    constructor(userRepository){
        this.userRepository= userRepository;
    }
    async register(registerData) {
        
        const { name, email, password } = registerData;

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
        
        await userActivityLogger(user.id, ACTION_TYPE_CONSTANTS.CREATE, "USER", user.id,`User registered with id: ${user.id} `);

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
        await userActivityLogger(user.id, ACTION_TYPE_CONSTANTS.LOGIN, "USER", user.id,`User Logged in with id: ${user.id} `);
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

    async logout(userId) {
        await userActivityLogger(
            userId, 
            ACTION_TYPE_CONSTANTS.LOGOUT, 
            "USER", 
            userId,
            `User logged out with id: ${userId}`
        );
        return { message: 'Logged out successfully' };
    }

    async refreshToken(refreshTokenValue) {
        if (!refreshTokenValue) {
            throw new SecurityException('Refresh token is required', StatusCodes.UNAUTHORIZED);
        }

        try {
            const decoded = verifyRefreshToken(refreshTokenValue);
            
            const payload = {
                sub: decoded.sub,
                role: decoded.role
            };

            const newAccessToken = generateAccessToken(payload);
            const newRefreshToken = generateRefreshToken(payload);

            return {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken
            };
        } catch (err) {
            throw new SecurityException('Invalid or expired refresh token', StatusCodes.UNAUTHORIZED);
        }
    }
}

module.exports = AuthBusinessLogic