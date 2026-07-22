const ApiError = require("../api-error");
const MongoDB = require("../utils/mongodb.util");
const UserService = require("../services/user.service");

exports.register = async (req, res, next) => {
    try {

        const service = new UserService(MongoDB.client);

        const result = await service.create(req.body);

        res.send(result);

    } catch (error) {

        next(
            new ApiError(500, "Cannot create user")
        );

    }
};

exports.login = async (req, res, next) => {

    try {

        const service = new UserService(MongoDB.client);

        const user = await service.login(
            req.body.username,
            req.body.password
        );

        if (!user) {

            return next(
                new ApiError(401, "Sai tài khoản hoặc mật khẩu")
            );

        }

        res.send({
            success: true,
            user,
        });

    } catch (error) {

        next(
            new ApiError(500, "Login error")
        );

    }

};