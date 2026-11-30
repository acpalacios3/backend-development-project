import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET; // Secret key used to sign and verify JWT tokens
const expiration = "2h"; // Token expiration


// Generate a JWT for an authenticated user
export function signToken({ username, email, _id }) {

    //  create the information that will be stored inside the token
    const payload = { username, email, _id };
    //  Sign the payload with the secret key and set its expiration
    return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
}
