import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

// ---------------------------------------------------------
// 1. AUTHENTICATION: Is the user logged in with a valid token?
// ---------------------------------------------------------
export const protectRoute = (req, res, next) => {
    // Extract the token from the HttpOnly cookie
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ status: 'error', message: 'Unauthorized - No token provided' });
    }

    try {
        // Verify the token signature and expiration
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach the user's ID to the request object for the next functions to use
        req.user = decoded; 
        next(); // Pass control to the next middleware/controller
    } catch (error) {
        return res.status(401).json({ status: 'error', message: 'Unauthorized - Invalid or expired token' });
    }
};

// ---------------------------------------------------------
// 2. AUTHORIZATION (RBAC): Does the user have the right role?
// ---------------------------------------------------------
// We use a closure here so we can pass an array of allowed roles to the middleware
export const checkOrgRole = (allowedRoles) => {
    return async (req, res, next) => {
        // We expect the organization ID to be in the URL parameters (e.g., /api/orgs/:orgId/boards)
        // or in the request body depending on the route type.
        const orgId = req.params.orgId || req.body.organization_id;
        const userId = req.user.id; // This comes from the protectRoute middleware above

        if (!orgId) {
            return res.status(400).json({ status: 'error', message: 'Organization ID is required for role validation' });
        }

        try {
            // Query the junction table to find this user's specific role in this specific organization
            const result = await pool.query(
                'SELECT role FROM organization_members WHERE user_id = $1 AND organization_id = $2',
                [userId, orgId]
            );

            // If no record exists, they aren't in the org at all
            if (result.rows.length === 0) {
                return res.status(403).json({ status: 'error', message: 'Forbidden - You are not a member of this organization' });
            }

            const userRole = result.rows[0].role;

            // Check if their role is in the array of allowed roles
            if (!allowedRoles.includes(userRole)) {
                return res.status(403).json({ 
                    status: 'error', 
                    message: `Forbidden - Requires one of the following roles: ${allowedRoles.join(', ')}` 
                });
            }

            // Attach the role to the request just in case the controller needs it
            req.userRole = userRole;
            next();

        } catch (error) {
            console.error('RBAC Error:', error);
            res.status(500).json({ status: 'error', message: 'Internal server error during authorization' });
        }
    };
};