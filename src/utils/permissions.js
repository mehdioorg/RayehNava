const { getRole } = require("../database/userRepository");

function isOwner(userId) {

    return getRole(userId) === "owner";

}

function isContentAdmin(userId) {

    const role = getRole(userId);

    return role === "owner" || role === "content_admin";

}

module.exports = {
    isOwner,
    isContentAdmin
};