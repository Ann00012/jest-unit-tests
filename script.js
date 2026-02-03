function validateUsername(name) { 
    if (!name) return false;
    else if (name.trim().length <= 3 || name.length>=15) return false;
    else return true;
};

function upperCase(str) {
    if (typeof str !== "string") return  "Not a string";
    return str.toUpperCase();
};

function priceOfProduct(price) { 
    if (typeof price !== 'number' || price <= 0||Number.isNaN(price)) {
        return false;
    }
    return price * 1;
}

function getVipUsers(users) { 
    if (!Array.isArray(users)) { 
        return [];
    };
    return users.filter(user => user.isVip === true);
};

function addRole(roles, newRole) {
    if (roles.includes(newRole)) return roles;
    return [...roles, newRole];
}

async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        if (!response.ok) return "Error";
        const data = await response.json();
        return data;
    } catch (error) {
        return "Network Error";
    }
};

module.exports = { validateUsername, upperCase,priceOfProduct,getVipUsers, addRole,getPosts}; 