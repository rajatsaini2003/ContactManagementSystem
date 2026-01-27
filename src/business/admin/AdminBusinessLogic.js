const bcrypt = require("bcryptjs");
const NotFoundException = require('../../exceptions/NotFoundException');
const {BCRYPT_ROUNDS} = require('../../config/constantsConfig');
const AppError = require("../../exceptions/AppError");
const { StatusCodes } = require("http-status-codes");
class AdminBusinessLogic{
    constructor({ adminRepository }){
        this.adminRepository= adminRepository;
    }
    async getAllUsers() {
        const users = await this.adminRepository.getAllUsers();
        if(!users){
            throw new NotFoundException('User')
        }

        return users;
    }
    async createUser(userData){
        // Check for duplicate email
        const existingUser = await this.adminRepository.findUserByEmail(userData.email);
        if (existingUser) {
            throw new AppError('User with this email already exists',StatusCodes.CONFLICT);
        }

        const hashedPassword = await bcrypt.hash(userData.password, BCRYPT_ROUNDS);
        userData.password = hashedPassword;
        const result = await this.adminRepository.createUser(userData);
        return result;
    }
    async updateUser(userId, updateData){
        // Check if user exists
        const existingUser = await this.adminRepository.findUserById(userId);
        if (!existingUser) {
            throw new NotFoundException('User');
        }

        // Check for duplicate email (excluding current user)
        if (updateData?.email) {
            const duplicateEmail = await this.adminRepository.findUserByEmailExcludingId(updateData.email, userId);
            if (duplicateEmail) {
                throw new AppError('User with this email already exists',StatusCodes.CONFLICT);
            }
        }

        if(updateData?.password){
            const hashedPassword = await bcrypt.hash(updateData.password, BCRYPT_ROUNDS);
            updateData.password = hashedPassword;
        }
        const result = await this.adminRepository.updateUser(userId, updateData);
        return result;
    }
    async getUserActivityLogs(userId){
        const result = await this.adminRepository.getUserActivityLogs(userId);
        return result;
    }

    async deleteUserById(userId) {
        const deleted = await this.adminRepository.deleteUserById(userId);
        if (!deleted) {
            throw new NotFoundException('User');
        }
        return true;
    }

}

module.exports = AdminBusinessLogic