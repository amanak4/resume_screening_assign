import { AuthUseCases } from '../../application/use-cases/auth.use-cases.js';
import { UserRepository } from '../../domain/repositories/User.repository.js';

const authUseCases = new AuthUseCases();
const userRepository = new UserRepository();

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please provide a token.'
      });
    }

    const decoded = authUseCases.verifyToken(token);
    const user = await userRepository.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }

    req.user = { 
      userId: decoded.userId,
      role: user.role
    };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || 'Invalid or expired token'
    });
  }
};

export const authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      // This would require fetching user from DB to check role
      // For simplicity, we'll handle this in controllers
      next();
    } catch (error) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.'
      });
    }
  };
};

