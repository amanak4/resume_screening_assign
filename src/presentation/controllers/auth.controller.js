import { AuthUseCases } from '../../application/use-cases/auth.use-cases.js';
import { successResponse, errorResponse } from '../../shared/utils/response.util.js';

const authUseCases = new AuthUseCases();

export class AuthController {
  async register(req, res) {
    try {
      const { email, password, name, role, organization } = req.body;

      if (!email || !password || !name) {
        return errorResponse(res, 400, 'Email, password, and name are required');
      }

      const result = await authUseCases.register({
        email,
        password,
        name,
        role,
        organization
      });

      return successResponse(res, 201, 'User registered successfully', result);
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return errorResponse(res, 400, 'Email and password are required');
      }

      const result = await authUseCases.login(email, password);
      return successResponse(res, 200, 'Login successful', result);
    } catch (error) {
      return errorResponse(res, 401, error.message);
    }
  }

  async getProfile(req, res) {
    try {
      const user = await authUseCases.getProfile(req.user.userId);
      return successResponse(res, 200, 'Profile retrieved successfully', user);
    } catch (error) {
      return errorResponse(res, 404, error.message);
    }
  }
}

