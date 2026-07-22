const { ObjectId } = require("mongodb");

class UserService {
    constructor(client) {
        this.User = client.db().collection("users");
    }

    extractUserData(payload) {
        const user = {
            username: payload.username,
            password: payload.password,
        };

        Object.keys(user).forEach(
            (key) => user[key] === undefined && delete user[key]
        );

        return user;
    }

    async create(payload) {
        const user = this.extractUserData(payload);

        return await this.User.insertOne(user);
    }

    async login(username, password) {
        return await this.User.findOne({
            username,
            password,
        });
    }

    async findAll() {
        return await this.User.find({}).toArray();
    }
}

module.exports = UserService;