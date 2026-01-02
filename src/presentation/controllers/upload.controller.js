import { CloudinaryService } from '../../infrastructure/external/cloudinary.service.js';
import { successResponse, errorResponse } from '../../shared/utils/response.util.js';

export class UploadController {
  async uploadFile(req, res) {
    try {
      if (!req.file) {
        return errorResponse(res, 400, 'No file uploaded');
      }

      const uploadResult = await CloudinaryService.uploadFile(req.file);
      
      return successResponse(res, 200, 'File uploaded successfully', {
        url: uploadResult.url,
        publicId: uploadResult.publicId
      });
    } catch (error) {
      return errorResponse(res, 400, error.message);
    }
  }
}

