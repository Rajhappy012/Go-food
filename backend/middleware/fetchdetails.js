import jwt from 'jsonwebtoken';
const jwtSecret = "HaHa"; // same as in Auth.js

const fetch = (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ error: "Access denied, token missing!" });
    }

    try {
        const data = jwt.verify(token, jwtSecret);
        req.user = data.user;
        next();
    } catch (error) {
        console.error(error);
        res.status(401).send({ error: "Invalid token" });
    }
};

export default fetch;
